<p align="center">
  <a href="https://github.com/omkar87796-sudo/NovaRoute">
    <img src="https://raw.githubusercontent.com/omkar87796-sudo/NovaRoute/main/public/logo.svg" width="240" alt="NovaRoute Logo" />
  </a>
</p>

<h1 align="center">NovaRoute</h1>

<p align="center"><b>Free AI coding gateway</b> — your own OmniRoute-style platform with exactly 3 free Kilo Code models.</p>

<p align="center">
  Use this instead of OmniRoute. No signup, no API key, no credit card. Just run it and start coding.
</p>

## Quick Start (Usage Log)

People use NovaRoute in three ways:

### 1. Web UI (chat in browser)
Open `http://localhost:4000/` — select a model from the left sidebar, type your coding question, and get responses instantly.

### 2. AI coding agent (OpenCode, Claude Code, Cursor, Cline, Copilot)
Point your tool's base URL to:
```
http://localhost:4000/v1
```
Then pick one of the 3 free models in your agent settings. No API key required.

### 3. Direct API (curl / code)
```bash
curl http://localhost:4000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"kc/kilo-auto/free","messages":[{"role":"user","content":"write a python hello world"}]}'
```

---

## The 3 Free Models

| Model | ID |
|-------|----|
| Kilo Auto Free | `kc/kilo-auto/free` |
| Particle AI | `kc/particle-ai/particle-1:free` |
| NVIDIA Nemotron Lightning | `kc/nvidia/nemotron-3.5-lightning:free` |

All models are **free** — no keys, no billing.

## Features

- OpenAI-compatible `/v1/chat/completions` and `/v1/models` endpoints
- Automatic fallback across the 3 models if one is unavailable
- Per-IP rate limiting (120 req/min)
- Prompt response caching (10 min TTL)
- SSE streaming support
- Token usage tracking per IP (24h reset) at `/api/usage`
- Web UI with model selector and chat box
- MIT licensed

## Install & Run

```bash
# 1. Clone the repo
git clone https://github.com/omkar87796-sudo/NovaRoute.git
cd NovaRoute

# 2. Install dependencies
npm install

# 3. Build
npm run build

# 4. Start (defaults to port 4000)
npm start
# or: PORT=3000 npm start

# Dev mode
npm run dev
```

## Usage Examples

**List models:**
```bash
curl http://localhost:4000/v1/models
```

**Chat completion:**
```bash
curl http://localhost:4000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"kc/kilo-auto/free","messages":[{"role":"user","content":"explain recursion in javascript"}]}'
```

**Check token usage:**
```bash
curl http://localhost:4000/api/usage
```

Works with Claude Code, Codex, Cursor, Cline, Copilot — point the base URL to `http://localhost:4000/v1`.

## Docker

```bash
# Build
docker build -t novaroute:latest .

# Run
docker run -d -p 4000:20128 --name novaroute --restart unless-stopped novaroute:latest
```

Then access at `http://localhost:4000/` (UI) or `http://localhost:4000/v1` (API).

## Deploy to a VPS (for public use)

```bash
git clone https://github.com/omkar87796-sudo/NovaRoute.git
cd NovaRoute
docker build -t novaroute:latest .
docker run -d -p 80:20128 --name novaroute --restart unless-stopped novaroute:latest
```

Point your domain at the server IP. Users access `http://<your-ip>/` for the UI and `http://<your-ip>/v1` for the API.

## License

MIT
