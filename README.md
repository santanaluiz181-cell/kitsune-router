<div align="center">

<img src="assets/kitsune-github-banner.svg" alt="Kitsune Router Animated Hero Banner" width="100%" />

# Kitsune Router

<p>
  <strong><a href="README.md">English (US)</a></strong> · <a href="README.pt-BR.md">Português (Brasil)</a>
</p>

**Turn your Antigravity, Codex, OpenAI-compatible, and MCP clients into a live multi-account AI workstation with automatic 429 failover, Windows DPAPI key encryption, PrivacyGuard, and an animated floating Pill HUD.**

[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D24-181615?style=for-the-badge&logo=node.js&logoColor=FF7D26)](https://nodejs.org/)
[![MCP Protocol](https://img.shields.io/badge/Antigravity-MCP%20Ready-FF7D26?style=for-the-badge&labelColor=181615)](src/adapters/mcp_server_adapter.ts)
[![Windows DPAPI](https://img.shields.io/badge/Vault-Windows%20DPAPI-181615?style=for-the-badge&logo=windows&logoColor=FF7D26)](src/adapters/dpapi_vault_adapter.ts)
[![PrivacyGuard](https://img.shields.io/badge/PrivacyGuard-Zero--Leak-10B981?style=for-the-badge&labelColor=181615)](src/domain/router_engine.ts)
[![Graph-Mem-Archify](https://img.shields.io/badge/Memory%20OS-Graph--Mem--Archify%20v3-10B981?style=for-the-badge&labelColor=181615)](https://github.com/santanaluiz181-cell/graph-mem-archify)
[![OpenAI Compatible](https://img.shields.io/badge/Gateway-%2Fv1%2Fchat%2Fcompletions-181615?style=for-the-badge&logo=openai&logoColor=FF7D26)](src/adapters/http_gateway_adapter.ts)

</div>

---

<table>
<tr>
<td width="64%" valign="top">

### Curious Companion, Zero-Drama Multi-Account Routing

Just like `codex-with-chatgpt` bridges CLI agents with user-authenticated web accounts, **Kitsune Router** gives Antigravity, Codex, and OpenAI SDK clients one unified local bridge (`127.0.0.1:4319`) backed by your **Google Account (`Gemini 3.8 Pro`, `Gemini 3.5 Flash`, `Deep Research`)**, **Claude (`Sonnet 4.5`, `Opus 4`)**, **DeepSeek (`V3`, `Reasoner R1`)**, **OpenRouter**, and **Ollama**.

When connected via MCP, a live **MJ-Notch Compact Pill HUD** floats smoothly alongside your IDE:
- Sleeps gently (`Zzz`) while waiting for work
- Gives a crisp wake-up startle (**sustinho**) the instant an Antigravity MCP request arrives
- Locks its focus glasses while rotating keys & quotas (`429` failover)
- Dances on completion, gets dizzy on errors, stores valid keys in the safe, and tosses bad keys straight into the trash

</td>
<td width="36%" align="center" valign="middle">
  <img src="assets/kitsune-curious-peek.svg" alt="Curious Kitsune peeking around corner into code terminal" width="260" />
</td>
</tr>
</table>

---

## Native Graph-Mem-Archify Integration (Zero-Downtime Memory OS)

<p align="center">
  <a href="https://github.com/santanaluiz181-cell/graph-mem-archify">
    <img src="assets/kitsune-graph-mem-bridge-banner.webp" alt="Kitsune Router bridging Graph-Mem-Archify Memory OS v3.0 with anti-429 failover" width="100%" />
  </a>
</p>

<table>
<tr>
<td width="34%" align="center" valign="middle">
  <a href="https://github.com/santanaluiz181-cell/graph-mem-archify">
    <img src="assets/kitsune-memory-keeper-card.webp" alt="Kitsune guarding the hexagonal Graph-Mem-Archify memory vault cube" width="240" />
  </a>
</td>
<td width="66%" valign="top">

**Kitsune Router** (`http://127.0.0.1:4319/v1`) serves as the **zero-downtime inference engine (anti-429)** for the `@claude-mem` (`:37777`) observer pillar inside [**Graph-Mem-Archify v3.0**](https://github.com/santanaluiz181-cell/graph-mem-archify), uniting 5 local pillars with no Docker and no mandatory paid API keys:

1. **Graphify AST** (`.graphify.json`): deterministic symbol graph and hub centrality (`0` LLM tokens).
2. **`@claude-mem` (`:37777`)**: persistent cross-session observation memory powered by Kitsune Router.
3. **Archify HTML5** (`.archify/architecture.html`): interactive standalone architecture maps derived from the graph.
4. **TokenEconomizer**: tool pruning, local micro-skills, and loop guardrails.
5. **Memory OS (7 layers)**: SQLite WAL + FTS5 with Bayesian trust scoring, cross-session Fabric, incremental SHA-256 Wiki, and Ground Truth hierarchy.

Using `interleaveCandidatesBySlot` (round-robin across providers in `src/domain/router_engine.ts`), Kitsune never stalls on a single exhausted slot: whenever a provider hits HTTP `429`, observations, decisions, FTS5 facts, and session summaries seamlessly rotate to the next healthy provider.

</td>
</tr>
</table>

### Observer Setup (`~/.claude-mem/settings.json`)

Use this sanitized snippet (zero real keys; Kitsune pulls encrypted secrets from the Windows DPAPI vault):

```json
{
  "CLAUDE_MEM_PROVIDER": "openai-compatible",
  "CLAUDE_MEM_OPENAI_BASE_URL": "http://127.0.0.1:4319/v1",
  "CLAUDE_MEM_OPENAI_API_KEY": "kitsune-local",
  "CLAUDE_MEM_OPENAI_MODEL": "nvidia/qwen4-35b-a3b",
  "CLAUDE_MEM_FALLBACK_MODEL": "openrouter/particle-ai/particle-1:free",
  "CLAUDE_MEM_GEMINI_MODEL": "gemini-3.1-flash-lite"
}
```

### Run the Combined Pipeline

```powershell
# 1. Start Kitsune Router on port 4319 (with DPAPI vault slots loaded)
npm start

# 2. Index your repository with Graph-Mem-Archify v3.0 (AST + @claude-mem + Archify HTML5)
node /path/to/graph-mem-archify/src/cli.mjs . --project MyProject --out .archify/architecture.html
```

> [!TIP]
> **Zero-quota fallback (Offline Memory Queue):** if every provider enters HTTP `429` cooldown simultaneously, `graph-mem-archify` provides an append-only disk buffer (`.memory-os/offline_queue.md`, `0` tokens) with secret/CPF `SecurityGuard` and deduplicated replay:
> `node /path/to/graph-mem-archify/src/cli.mjs queue add --project MyProject --title "..." --text "..."` and later `queue replay --port 37777` (or `--local-only` into SQLite FTS5).

---

## Architecture (`Hexagonal Core + Loopback MCP Relay`)

```mermaid
flowchart LR
    IDE["Antigravity / Codex / OpenAI Client"] -->|stdio JSON-RPC| MCP["McpServerAdapter"]
    IDE -->|POST /v1/chat/completions| HTTP["HttpGatewayAdapter (:4319)"]
    GMA["Graph-Mem-Archify / @claude-mem (:37777)"] -->|POST /v1/chat/completions| HTTP
    MCP -->|POST /api/internal/event| HTTP
    HTTP -->|SSE /api/events| PILL["Floating Compact Pill HUD (/?mode=pill)"]
    MCP --> ORCH["RouterOrchestrator"]
    HTTP --> ORCH
    ORCH --> PG["PrivacyGuard + 429 Round-Robin Engine"]
    PG -->|NVIDIA NIM| NIM["OpenAICompatAdapter (qwen4-35b / nemotron-3.5)"]
    PG -->|Google AI Studio / OAuth| GEM["GeminiApiAdapter (gemini-3.1-flash-lite / gemma-4 / 3.8)"]
    PG -->|OpenRouter| ORT["OpenAICompatAdapter (particle-1:free / flint:free)"]
    PG -->|Pollinations / Freebuff| POL["OpenAICompatAdapter (/openai zero-key)"]
    PG -->|Claude| ANT["AnthropicAdapter (/v1/messages)"]
    PG -->|DeepSeek / WusRouter / Ollama| OAI["OpenAICompatAdapter (/v1/chat/completions)"]
    ORCH --> VAULT["Windows DPAPI Encrypted Vault"]
    ORCH --> SQLITE["SQLite Usage & Audit Ledger"]
```

---

## Supported Providers & Models

| Provider ID | Auth / Plan Connection | Live Catalog Highlights | PrivacyGuard |
| :--- | :--- | :--- | :--- |
| `nvidia` | NVIDIA NIM / Build API Key | `nvidia/qwen4-35b-a3b`, `nvidia/nemotron-3.5-super-vl-120b-a12b`, `nvidia/nemotron-3.5-lightning-30b-a3b`, `nvidia/nemotron-3-ultra-550b-a55b` | Public only |
| `google-ai-studio` | Google AI Studio API Keys (multi-slot rotation) | `gemini-3.1-flash-lite`, `gemma-4-26b-a4b-it`, `gemini-3.8-pro`, `gemini-4-hydrogen`, `gemini-4-argon` | Public only |
| `google-oauth` | Linked Google Account (`ya29...` / Gemini CLI OAuth) | `gemini-3.8-pro`, `gemini-3.5-flash`, `gemini-deep-research` | Public only |
| `openrouter` | OpenRouter Key (`:free` tiers supported) | `openrouter/particle-ai/particle-1:free`, `openrouter/openrouter/free`, `openrouter/nvidia/nemotron-3.5-lightning:free`, `openrouter/recursive/flint-v1.1:free` | Public only |
| `freebuff` | Pollinations Zero-Key (`https://text.pollinations.ai/openai`) | `freebuff/codebuff-deepseek-open` (upstream `openai`, no key needed) | Public only |
| `anthropic` | Claude Console API Key or OAuth session token | `anthropic/claude-sonnet-4-5`, `anthropic/claude-opus-4` | Public only |
| `deepseek` | DeepSeek Platform Key | `deepseek/deepseek-chat` (V3), `deepseek/deepseek-reasoner` (R1) | Public only |
| `wusrouter` | OpenAI-compatible gateway (`https://wusrouter.com/v1`) | Models configured on your WusRouter slot | Public only |
| `ollama` | 100% offline local engine (`127.0.0.1:11434`) | `ollama/qwen2.5-coder:14b` + any local model | **Confidential & Public** |

> [!NOTE]
> **Free Buffer / Pollinations (`freebuff`) Notice**: The `freebuff` provider now routes to the zero-key Pollinations OpenAI-compatible endpoint (`https://text.pollinations.ai/openai`) with automatic in-flight ad sanitization and `reasoning_content` / `reasoning` fallback. Because it is a shared public service, expect occasional rate limits or cold starts; keep your NVIDIA, Google AI Studio, OpenRouter, or local Ollama slots active for uninterrupted workflows.

---

## Quick Start

### 1. Start the Control Board & Local Gateway

```bash
npm start
```

Open **`http://127.0.0.1:4319`** (panel) or **`http://127.0.0.1:4319/?mode=pill`** (floating Compact Pill HUD).
On Windows, you can also run:

```bash
node src/cli.ts hud
```

### 2. Plug into Antigravity (`mcp_config.json`)

Add `kitsune-router` to your Antigravity / Codex / Claude Desktop MCP configuration:

```json
{
  "mcpServers": {
    "kitsune-router": {
      "command": "node",
      "args": ["C:/Users/tharcio/Downloads/API rotativa Gemini/src/cli.ts", "mcp"]
    }
  }
}
```

When the MCP bridge starts:
1. It checks whether `127.0.0.1:4319` is already listening. If free, it starts the local UI gateway in-process; if already running, it relays live MCP events to the active HUD over loopback HTTP.
2. On Windows desktop sessions, it opens the Compact Pill HUD (pass `--no-hud` or `KITSUNE_NO_HUD=1` for headless/CI environments).
3. Your agent gains 8 operational MCP tools:
   - **`kitsune_route_prompt`**: smart multi-account rotation with 429 backoff and prompt privacy gates.
   - **`kitsune_status`**: live telemetry of active slots, health, and cooldown timers.
   - **`kitsune_list_slots`**: list configured provider slots with masked tokens.
   - **`kitsune_toggle_slot`**: dynamically enable or disable specific keys or providers.
   - **`kitsune_list_models`**: browse supported models across Gemini, Claude, DeepSeek, and local LLMs.
   - **`kitsune_open_pill`**: trigger the desktop floating Compact Pill HUD.
   - **`kitsune_list_workspace_files`**: inspect project tree and files across Antigravity workspaces.
   - **`kitsune_read_workspace_file`**: read targeted file sections with StartLine/EndLine pagination.
   - **`kitsune_write_workspace_file`**: apply surgical edits and file creations directly to local projects.

### 3. Lightweight Model Delegation & Interactive Toggle Menu (Gemini 3.8 Flash Low vs Kitsune MCP)

When operating with **Gemini 3.8 Flash** on low reasoning effort or initiating quota-heavy tasks, the assistant automatically opens the interactive decision prompt (`ask_question`):

1. **Turn ON Kitsune Router MCP**:
   - **User Choice**: Turn on MCP (Use Kitsune Router rotated APIs).
   - **Server State**: `POST /api/config/mcp-toggle` triggered → `mcpEnabled: true`.
   - **Active Behavior**: Prompts and tools rotate across DPAPI vault providers (Google AI Studio, WusRouter, NVIDIA, FreeBuffer, Ollama) with 429 failover without consuming IDE token limits.

2. **Turn OFF MCP**:
   - **User Choice**: Turn off MCP (Use native Gemini 3.8 Flash Low in Antigravity IDE).
   - **Server State**: `POST /api/config/mcp-toggle` triggered → `mcpEnabled: false`.
   - **Active Behavior**: Zero calls to Kitsune Router MCP. All executions, file reads, and tool invocations run directly on the native IDE model.

> **Persistent Status Footer**:
> Every agent status response reports the current routing state and allows the user to switch at any moment by asking to turn MCP on or off.

### 4. Optional Agent Skill (`skills/kitsune-router/SKILL.md`)

Copy [`skills/kitsune-router/SKILL.md`](skills/kitsune-router/SKILL.md) into your workspace or global skills folder so agents automatically follow `PrivacyGuard` confidentiality rules and wake up the Pill HUD when routing prompts.

### 5. Connect Accounts Safely (User-Initiated)

Inside **`03 // COFRE DPAPI`**:
- **Importar sessao Gemini CLI**: explicitly imports your authenticated local `~/.gemini/oauth_creds.json` access token into Windows DPAPI storage without exposing secrets over plain HTTP responses.
- **Abrir login oficial**: opens Google Account, Gemini Web (`3.8 Pro` / `Deep Research`), Claude Console, or DeepSeek Platform directly in your default browser so you remain 100% in control of authentication and terms of service.
- **Batch local sync**: run `node scripts/import_mj_keys.ts` to sync local provider keys into the encrypted Windows DPAPI vault without committing plaintext secrets.

---

## Development & Quality Gates

```bash
npm test
npm run test:coverage
npm run audit:gates
```

- Zero runtime dependencies outside Node.js >= 24 built-ins (`node:sqlite`, `node:http`, `node:crypto`).
- Enforced hexagonal layering (`domain -> ports -> app -> adapters`), max `520` LOC/module, max `60` LOC/function, acyclic dependency graph.
