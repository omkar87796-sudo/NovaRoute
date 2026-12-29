"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const axios_1 = __importDefault(require("axios"));
const uuid_1 = require("uuid");
const app = (0, express_1.default)();
const PORT = process.env.PORT || 4000;
// Kilo AI Gateway base URL (OpenAI-compatible)
const KILO_BASE = 'https://ai-gateway.kilo.ai/api/v1';
// The 3 free Kilo Code models (exactly these, no others)
const MODELS = [
    { id: 'kc/kilo-auto/free', kiloId: 'kilo-auto/free' },
    { id: 'kc/particle-ai/particle-1:free', kiloId: 'particle-ai/particle-1:free' },
    { id: 'kc/nvidia/nemotron-3.5-lightning:free', kiloId: 'nvidia/nemotron-3.5-lightning:free' },
];
// In-memory quota tracker per IP (requests per minute)
const quotaStore = new Map();
const QUOTA_LIMIT = 120; // requests per minute per IP
const QUOTA_WINDOW_MS = 60 * 1000;
// Token usage tracking per IP (24h reset)
const usageStore = new Map();
const USAGE_RESET_MS = 24 * 60 * 60 * 1000;
// Simple prompt cache (key -> response text)
const cacheStore = new Map();
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
function getIp(req) {
    return req.ip || req.socket.remoteAddress || 'unknown';
}
function checkQuota(ip) {
    const now = Date.now();
    const entry = quotaStore.get(ip);
    if (!entry || now - entry.windowStart > QUOTA_WINDOW_MS) {
        quotaStore.set(ip, { count: 1, windowStart: now });
        return { ok: true, remaining: QUOTA_LIMIT - 1 };
    }
    entry.count++;
    return { ok: entry.count <= QUOTA_LIMIT, remaining: Math.max(0, QUOTA_LIMIT - entry.count) };
}
function trackUsage(ip, tokens) {
    const now = Date.now();
    let entry = usageStore.get(ip);
    if (!entry || now - entry.lastReset > USAGE_RESET_MS) {
        entry = { tokens: 0, requests: 0, lastReset: now };
        usageStore.set(ip, entry);
    }
    entry.tokens += tokens;
    entry.requests += 1;
}
function getUsage(ip) {
    const entry = usageStore.get(ip);
    if (!entry)
        return { tokens: 0, requests: 0 };
    return { tokens: entry.tokens, requests: entry.requests };
}
app.use((0, cors_1.default)());
app.use(express_1.default.json({ limit: '2mb' }));
// ---- Serve UI ----
app.use(express_1.default.static('public'));
app.get('/', (_req, res) => {
    res.sendFile('index.html', { root: 'public' });
});
// ---- Health ----
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', models: MODELS.length });
});
// ---- List models (OpenAI-compatible) ----
app.get('/v1/models', (_req, res) => {
    res.json({
        object: 'list',
        data: MODELS.map((m) => ({
            id: m.id,
            object: 'model',
            created: Math.floor(Date.now() / 1000),
            owned_by: 'kilo-code',
        })),
    });
});
// ---- Cache helpers ----
function cacheKey(body) {
    return `${body.model}|${JSON.stringify(body.messages)}|${body.temperature ?? 0}|${body.max_tokens ?? 0}`;
}
function getCache(key) {
    const e = cacheStore.get(key);
    if (!e || Date.now() - e.ts > CACHE_TTL_MS)
        return null;
    return e.text;
}
function setCache(key, text) {
    cacheStore.set(key, { text, ts: Date.now() });
}
// ---- Chat completions (OpenAI-compatible) ----
app.post('/v1/chat/completions', async (req, res) => {
    const ip = getIp(req);
    const q = checkQuota(ip);
    if (!q.ok) {
        return res.status(429).json({
            error: { message: 'Rate limit exceeded', type: 'rate_limit_error', param: null, code: 429 },
        });
    }
    const { model, messages, temperature, max_tokens, stream = false, ...rest } = req.body || {};
    // Resolve model -> kiloId; default to first model if missing/invalid
    const modelEntry = MODELS.find((m) => m.id === model || m.kiloId === model) || MODELS[0];
    const kiloModel = modelEntry.kiloId;
    // Cache lookup (non-streaming only)
    if (!stream) {
        const ck = cacheKey({ model: kiloModel, messages, temperature, max_tokens });
        const cached = getCache(ck);
        if (cached) {
            return res.json({
                id: 'chatcmpl-' + (0, uuid_1.v4)(),
                object: 'chat.completion',
                created: Math.floor(Date.now() / 1000),
                model,
                choices: [{ index: 0, message: { role: 'assistant', content: cached }, finish_reason: 'stop' }],
                usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
            });
        }
    }
    // Forward to Kilo gateway with fallback across the 3 models
    let lastError = null;
    let kiloRes = null;
    const modelsToTry = MODELS.filter((m) => m.kiloId !== kiloModel)
        .concat(MODELS.find((m) => m.kiloId === kiloModel));
    for (const attempt of modelsToTry) {
        try {
            const payload = {
                model: attempt.kiloId,
                messages,
                temperature: temperature ?? 0.7,
                ...(max_tokens ? { max_tokens } : {}),
                stream,
                ...rest,
            };
            if (stream) {
                // Streaming: pipe SSE directly
                res.setHeader('Content-Type', 'text/event-stream');
                res.setHeader('Cache-Control', 'no-cache');
                res.setHeader('Connection', 'keep-alive');
                const resp = await axios_1.default.post(`${KILO_BASE}/chat/completions`, payload, { responseType: 'stream', headers: { 'Content-Type': 'application/json' } });
                resp.data.on('data', (chunk) => res.write(chunk));
                resp.data.on('end', () => res.end());
                resp.data.on('error', (err) => {
                    if (!res.headersSent)
                        res.status(502).json({ error: { message: 'Upstream stream error', code: 502 } });
                    else
                        res.end();
                });
                return;
            }
            kiloRes = await axios_1.default.post(`${KILO_BASE}/chat/completions`, payload, { headers: { 'Content-Type': 'application/json' } });
            break; // success
        }
        catch (err) {
            lastError = err;
            continue; // try next model
        }
    }
    if (!kiloRes) {
        return res.status(502).json({
            error: { message: 'All Kilo models unavailable', type: 'upstream_error', param: null, code: 502, detail: lastError?.message },
        });
    }
    const data = kiloRes.data;
    const content = data.choices?.[0]?.message?.content ?? '';
    const tokens = data.usage?.total_tokens ?? 0;
    trackUsage(ip, tokens);
    // Cache successful non-streaming response
    if (!stream) {
        const ck = cacheKey({ model: kiloModel, messages, temperature, max_tokens });
        setCache(ck, content);
    }
    res.json({
        id: 'chatcmpl-' + (0, uuid_1.v4)(),
        object: 'chat.completion',
        created: Math.floor(Date.now() / 1000),
        model,
        choices: [
            {
                index: 0,
                message: { role: data.choices?.[0]?.message?.role ?? 'assistant', content },
                finish_reason: data.choices?.[0]?.finish_reason ?? 'stop',
            },
        ],
        usage: data.usage ?? { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
    });
});
// ---- Get token usage ----
app.get('/api/usage', (req, res) => {
    const ip = getIp(req);
    res.json(getUsage(ip));
});
app.listen(PORT, () => {
    console.log(`NovaRoute listening on http://0.0.0.0:${PORT}`);
    console.log(`Models: ${MODELS.map((m) => m.id).join(', ')}`);
});
