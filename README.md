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

<p align="center">
  <a href="https://github.com/omkar87796-sudo/NovaRoute/stargazers"><img src="https://img.shields.io/github/stars/omkar87796-sudo/NovaRoute?style=for-the-badge" alt="GitHub stars"></a>
  <a href="https://github.com/omkar87796-sudo/NovaRoute/network/members"><img src="https://img.shields.io/github/forks/omkar87796-sudo/NovaRoute?style=for-the-badge" alt="GitHub forks"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/omkar87796-sudo/NovaRoute?style=for-the-badge" alt="License"></a>
  <a href="https://github.com/omkar87796-sudo/NovaRoute/actions"><img src="https://img.shields.io/github/actions/workflow/status/omkar87796-sudo/NovaRoute/ci.yml?style=for-the-badge" alt="CI status"></a>
  <a href="https://github.com/omkar87796-sudo/NovaRoute/issues"><img src="https://img.shields.io/github/issues/omkar87796-sudo/NovaRoute?style=for-the-badge" alt="Issues"></a>
</p>

---

## 🎯 Quick Start (Usage Log)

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

## 🆓 The 3 Free Models

| Model | Model ID | Context |
|-------|----------|---------|
| Kilo Auto Free | `kc/kilo-auto/free` | Auto router |
| Particle AI | `kc/particle-ai/particle-1:free` | Text + image capable |
| NVIDIA Nemotron Lightning | `kc/nvidia/nemotron-3.5-lightning:free` | 1M context window |

All models are **free** — no keys, no billing, no signup.

---

## ✨ NovaRoute vs OmniRoute

| Feature | OmniRoute | NovaRoute |
|---------|-----------|-----------|
| Models | 284+ free models | 3 free Kilo Code models |
| API Key Required | Sometimes | **Never** |
| Signup Required | Sometimes | **Never** |
| Credit Card | Sometimes | **Never** |
| Lightweight | Heavy | **Yes** |
| Self-hosted | Yes | **Yes** |
| OpenAI-compatible | Yes | **Yes** |
| Token Usage Tracking | Yes | **Yes** |
| Web UI | Yes | **Yes** |

---

## 🚀 Features

- **OpenAI-compatible** `/v1/chat/completions` and `/v1/models` endpoints
- **Automatic fallback** across the 3 models if one is unavailable
- **Per-IP rate limiting** (120 req/min)
- **Prompt response caching** (10 min TTL)
- **SSE streaming** support
- **Token usage tracking** per IP (24h reset) at `/api/usage`
- **Web UI** with model selector and chat box
- **MIT licensed**
- **Docker ready**

---

## 🛠️ Install & Run

### Option A: Local (Node.js)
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
```

### Option B: Docker (one command)
```bash
docker compose up -d
```

### Option C: Docker manual
```bash
docker build -t novaroute:latest .
docker run -d -p 4000:20128 --name novaroute --restart unless-stopped novaroute:latest
```

Then access:
- **UI:** `http://localhost:4000/`
- **API:** `http://localhost:4000/v1`

---

## 📖 Usage Examples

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

---

## ☁️ Deploy to a VPS (for public use)

```bash
git clone https://github.com/omkar87796-sudo/NovaRoute.git
cd NovaRoute
docker compose up -d
```

Point your domain at the server IP. Users access `http://<your-ip>/` for the UI and `http://<your-ip>/v1` for the API.

### Deploy buttons
[![Deploy to Railway](https://railway.app/button.svg)](https://railway.app/new/template/omkar87796-sudo/NovaRoute?referralCode=novaroute)
[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/omkar87796-sudo/NovaRoute)

---

## 🖼️ Screenshots

<details>
<summary>Click to expand screenshots</summary>

### Home page (model selector + API panel)
*Web UI showing model selection and API access panel*

### Chat interface
*Real-time chat with coding responses*

</details>

---

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to contribute.

## 📄 Code of Conduct

See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## 📄 License

[MIT](LICENSE)

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/omkar87796-sudo">omkar87796-sudo</a>
</p>
