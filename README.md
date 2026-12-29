# NovaRoute

Free AI coding gateway that proxies to exactly **3 Kilo Code free models**:

1. `kc/kilo-auto/free`
2. `kc/particle-ai/particle-1:free`
3. `kc/nvidia/nemotron-3.5-lightning:free`

Like OmniRoute but scoped to only these three free models — no keys, no quotas beyond per-IP rate limiting, fully free.

## Features

- OpenAI-compatible `/v1/chat/completions` and `/v1/models` endpoints
- Automatic fallback across the 3 models if one is unavailable
- Per-IP rate limiting (120 req/min)
- Prompt response caching (10 min TTL)
- SSE streaming support
- MIT licensed

## Install & run

```bash
# install deps
npm install

# build
npm run build

# start
npm start
# or: PORT=3000 npm start

# dev mode
npm run dev
```

## Usage

```bash
curl http://localhost:20128/v1/models

curl http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"kc/kilo-auto/free","messages":[{"role":"user","content":"write a hello world in python"}]}'
```

Works with Claude Code, Codex, Cursor, Cline, Copilot — point the base URL to `http://localhost:20128/v1`.

## Docker

```bash
docker build -t kiloroute .
docker run -p 20128:20128 kiloroute
```

## License

MIT
