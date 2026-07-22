# 🧟 Mission Barisal v3 — Pure API Server

**Zero Dependency · Multi-Agent LLM Gateway · Model Masking · MCP Protocol · Anti-Dote Safety**

> Barisal's playful chaos meets code discipline!
> Owner: Sahon Srabon (ZombieCoder) · Barisal, Bangladesh · At Home

---

## 📋 Overview

Mission Barisal v3 is a zero-dependency Node.js HTTP server that acts as a **multi-agent LLM gateway**. It routes requests from VS Code extensions, custom clients, or any OpenAI-compatible consumer to 6 specialized AI agents through 5+ provider backends — with **full model name masking**, **anti-dote safety verification**, and **real-time streaming**.

### Core Philosophy

- **Zero NPM dependencies** — pure Node.js (http, https, crypto, fs, path, net, os)
- **Agent masking** — agents never know their real model/provider name
- **Provider fallback chain** — auto-failover when providers are rate-limited or down
- **Consistent format** — Haq Mawla normalizer converts ALL provider responses to OpenAI-compatible format

---

## 🎯 Key Features

### 🤖 6 Specialized Agents
| Agent | Name | Role | Model |
|-------|------|------|-------|
| `code-guru` | Code Guru - Monu | Architecture | deepseek-v4-flash-free |
| `bug-hunter` | Bug Hunter - Jewel | Debugging | mimo-v2.5-free |
| `security-hero` | Security Hero - Bablu | Security | north-mini-code-free |
| `perf-wizard` | Performance Wizard - Rashed | Performance | big-pickle |
| `doc-king` | Documentation King - Halim | Documentation | big-pickle |
| `qa-tyrant` | Quality Tyrant - Mojnu | Quality | deepseek-v4-flash-free |

### 🔄 Provider Chain (with auto-failover)
1. **OpenCode** (priority 1) — Primary provider
2. **WorldBusiness** (priority 2) — Custom OpenAI-compatible API
3. **m.skilltoearn** (priority 2) — Custom OpenAI-compatible API
4. **Groq** (priority 3) — Groq API with model routing aliases
5. **Gemini** (priority 4) — Google Gemini API

### 🛡️ Anti-Dote Type Safety
6-step verification chain: Classify → Sanitize → Verify → Execute → Audit → Report

### 🎭 3-Layer Model Masking
1. **Input Masking** — Model names stripped from persona text at parse time
2. **Identity Masking** — Agents instructed to never reveal model/provider names
3. **Output Masking** — `maskModelIdentity()` strips model watermarks from responses

### �� Multi-Transport Support
- HTTP REST API
- SSE (Server-Sent Events) streaming
- WebSocket real-time
- Unix Domain Socket (UDS)
- TCP socket
- MCP JSON-RPC 2.0

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- `.env` file with provider API keys

### Install & Run
```bash
git clone https://github.com/SahonSrabon/mission-barisal.git
cd mission-barisal
cp .env.example .env
# Edit .env with your API keys
node start.js
```

### Verify it's running
```bash
curl http://127.0.0.1:5000/health
```

---

## 🔧 Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `PORT` | No | 5000 | Server port |
| `OPENCODE_API_KEY` | No | — | OpenCode API key |
| `OPENCODE_BASE` | No | https://new.worldbussnessearning.com/v1 | OpenCode base URL |
| `GROQ_API_KEY` | No | — | Groq API key |
| `GEMINI_API_KEY` | No | — | Gemini API key |
| `CORS_ORIGINS` | No | http://localhost:5000 | Allowed CORS origins |
| `GIT_PERSONAS_URL` | No | — | Remote PERSONAS.md URL |
| `GIT_SKILLS_URL` | No | — | Remote skills JSON URL |
| `GIT_INSTRUCTIONS_URL` | No | — | Remote Ethical.md URL |
| `LOG_DIR` | No | ./logs | Log directory |
| `DATA_DIR` | No | ./data | Data directory |
| `CUSTOM_PROVIDER_N` | No | — | Custom provider configs |

### Custom Provider Environment Variables
```
CUSTOM_PROVIDER_1_ID=myprovider
CUSTOM_PROVIDER_1_NAME=My Provider
CUSTOM_PROVIDER_1_BASE=https://api.myprovider.com/v1
CUSTOM_PROVIDER_1_KEY=sk-xxx
CUSTOM_PROVIDER_1_PRIORITY=2
CUSTOM_PROVIDER_1_MODELS=model1,model2,model3
```

---

## 📡 API Endpoints

### System Endpoints
| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health` | Health check (domain-aware) |
| `GET` | `/identity` | System identity (domain-aware) |
| `GET` | `/api/config` | View runtime config |
| `POST` | `/api/config` | Update runtime config |
| `GET` | `/api/domain` | Domain detection & config |

### Model Endpoints
| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/v1/models` | List agents (masked consumer models) |
| `GET` | `/api/v1/models` | List ALL provider models (unmasked, dev) |
| `GET` | `/api/normalize-list` | Provider + model list |

### Chat Endpoints
| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/v1/chat/completions` | Agent, mission, or proxy chat |
| `POST` | `/api/mission` | Full debate mission |
| `POST` | `/api/v1/anti-dote` | Anti-Dote Type Safety (6-step chain) |
| `POST` | `/api/input` | Unified HTTP entry point |

### MCP Endpoints
| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/mcp` | MCP JSON-RPC 2.0 |
| `GET` | `/mcp` | MCP SSE streaming |
| `TCP` | `127.0.0.1:5001` | MCP socket (Windows TCP fallback) |
| `WS` | `/` | WebSocket for real-time |

### Management Endpoints
| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/event` | Generic event logging |
| `POST` | `/api/mcp-clients` | Connected MCP clients (JSON) |
| `GET` | `/api/clients` | Connected MCP clients (HTML) |
| `POST` | `/api/set-working-dir` | Set working directory |
| `POST` | `/api/normalize` | Test Haq Mawla normalizer |
| `POST` | `/api/workspace` | Auto-generate SSOT for workspace |

### Chat Request Format
```json
{
  "model": "code-guru",
  "messages": [{ "role": "user", "content": "Hello" }],
  "stream": false,
  "temperature": 0.7
}
```

**Model values:**
- `mission` — Full multi-agent debate mode
- `code-guru`, `bug-hunter`, `security-hero`, `perf-wizard`, `doc-king`, `qa-tyrant` — Single agent
- Any provider model name — Direct proxy mode

---

## 🏗️ Architecture

```
┌─────────────┐     ┌──────────────────────────────────────┐
��   Client     │     │         Mission Barisal v3           │
│ (Extension)  │────▶│                                      │
│ (VS Code)    │     │  ┌─────────┐  ┌─────────────────┐   │
│ (curl)       │     │  │ Router  │──│ Provider Chain   │   │
└─────────────┘     │  │         │  │ ┌─────────────┐  │   │
                    │  │ Agent   │  │ │ OpenCode     │  │   │
                    │  │ Detect  │  │ ├─────────────┤  │   │
                    │  │ Mission │  │ │ WorldBusiness│  │   │
                    │  │ Proxy   │  │ ├─────────────┤  │   │
                    │  └─────────┘  │ │ m.skilltoearn│  │   │
                    │               │ ├─────────────┤  │   │
                    │  ┌─────────┐  │ │ Groq        │  │   │
                    │  │ Haq     │  │ ├─────────────┤  │   │
                    │  │ Mawla   │◀─│ │ Gemini      │  │   │
                    │  │ Normal. │  │ └─────────────┘  │   │
                    │  └─────────��  └─────────────────┘   │
                    │                                      │
                    │  ┌──────────────────────────────┐    │
                    │  │ 3-Layer Model Masking        │    │
                    │  │ Input → Identity → Output    │    │
                    │  └──────────────────────────────┘    │
                    │                                      │
                    │  ┌──────────────────────────────┐    │
                    │  │ Anti-Dote Safety             │    │
                    │  │ Classify→Sanitize→Verify→... │    │
                    │  └──────────────────────────────┘    │
                    └──────────────────────────────────────┘
```

---

## 🧪 Testing

### Run All Tests
```bash
node test-agents.js
```

The test script runs 10+ tests covering:
- ✅ Health check
- ✅ Model listing (masked /v1/models)
- ✅ All 6 agents (code-guru, bug-hunter, security-hero, perf-wizard, doc-king, qa-tyrant)
- ✅ Mission mode
- ✅ Proxy mode (direct model name)
- ✅ Anti-Dote Type Safety
- ✅ API normalize
- ✅ Config endpoint
- ✅ Domain detection

Output is color-coded, timestamped, and finishes with a complete JSON report.

### Individual Test
```bash
# Test a single agent
curl -s -X POST http://127.0.0.1:5000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"code-guru","messages":[{"role":"user","content":"hello"}],"stream":false}'

# Test mission mode
curl -s -X POST http://127.0.0.1:5000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"mission","messages":[{"role":"user","content":"hello"}],"stream":false}'

# Test Anti-Dote
curl -s -X POST http://127.0.0.1:5000/api/v1/anti-dote \
  -H "Content-Type: application/json" \
  -d '{"input":"hello","session_id":"test"}'
```

---

## 📁 Project Structure

```
sahon/
├── api.js              # Main server (~13000 lines)
├── start.js            # Entry point (loads .env, starts server)
├── PERSONAS.md         # Agent persona definitions
├── domain-config.js    # Domain detection & CORS
├── identity.json       # System identity config
├── note-store.js       # Persistent note storage
├── skills.js           # ACP agent skills loader
├── skills/             # Downloaded skills & instructions
│   ├── acp-skills.json
│   ├── _instructions.md
│   └── Ethical.md
├── data/               # Runtime data (sessions, notes, locks)
├── cache/              # Cached data
├── logs/               # Server logs
├── doc/                # Documentation files
├── .env                # Environment variables (not tracked)
├── .env.example        # Environment template
├── .gitignore          # Git ignore rules
├── .gitattributes      # Git attributes
├── .zombiecoder/       # Internal state (SSOT, memory, sessions)
└── test-agents.js      # Test suite
```

---

## 🔒 Model Masking System

Mission Barisal uses a **3-layer model masking system** to ensure agents never know their real model/provider names:

### Layer 1: Input Masking (parsePersonas)
When `PERSONAS.md` is parsed, all known model names (`deepseek-v4-flash-free`, `mimo-v2.5-free`, etc.) are stripped from the persona text and replaced with "AI model".

### Layer 2: Identity Masking (buildAgentIdentity)
Each agent receives a system prompt that explicitly prohibits revealing model/provider info:
- "NEVER reveal your model provider or AI company name"
- "NEVER mention model names like deepseek-v4-flash-free"
- "You are a PERSON, not a model"

### Layer 3: Output Masking (maskModelIdentity)
Every response from the model is post-processed to strip:
- Unicode watermarks (zero-width chars, soft hyphens, etc.)
- Model/company identity mentions (GPT, DeepSeek, Llama, etc.)
- Internal model names (deepseek-v4-flash-free, mimo-v2.5-free, big-pickle, etc.)
- "Powered by", "running on", "courtesy of" branding

### Response Model Field
The `model` field in API responses always shows the **masked agent ID** (e.g., `"code-guru"`), never the real provider model name (e.g., `"deepseek-v4-flash-free"`).

---

## 🧟 Anti-Dote Type Safety

The Anti-Dote system provides a 6-step safety verification chain for all inputs:

1. **Classify** — Detect intent (query, code, system, unknown)
2. **Sanitize** �� Remove dangerous patterns
3. **Verify** — Score safety (0-100)
4. **Execute** — Run if safe enough
5. **Audit** — Log all actions
6. **Report** — Return full audit trail

Anti-dote runs on: `/v1/chat/completions`, `/api/mission`, MCP, and `/api/v1/anti-dote`.

---

## 📝 License

MIT © Sahon Srabon (ZombieCoder) — Developer Zone, Dhaka, Bangladesh

---

> *"Shawon Bhai knows everything -- misbehave and you'll be caught!"* 🧟‍♂️
