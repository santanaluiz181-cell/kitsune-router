<div align="center">

<img src="assets/kitsune-github-banner.svg" alt="Kitsune Router Animated Hero Banner" width="100%" />

# Kitsune Router (PT-BR)

<p>
  <a href="README.md">English (US)</a> · <strong><a href="README.pt-BR.md">Português (Brasil)</a></strong>
</p>

**Transforme seu Antigravity, Codex, clientes compatíveis com OpenAI e MCP em uma estação de roteamento multi-contas ao vivo com rotação automática contra erro 429, cofre criptografado Windows DPAPI, PrivacyGuard e HUD flutuante em formato Pílula.**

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

### Raposa Curiosa, Roteamento Multi-Contas Sem Dor de Cabeça

Inspirado na praticidade de projetos como `codex-with-chatgpt`, o **Kitsune Router** entrega ao Antigravity, Codex e SDKs OpenAI um gateway local unificado (`127.0.0.1:4319`) conectado à sua **Conta Google (`Gemini 3.8 Pro`, `Gemini 3.5 Flash`, `Deep Research`)**, **Claude (`Sonnet 4.5`, `Opus 4`)**, **DeepSeek (`V3`, `Reasoner R1`)**, **OpenRouter** (incluindo modelos `:free` para quem está no modo econômico) e **Ollama** 100% local.

Ao conectar via MCP no Antigravity, a **Compact Pill HUD** (estilo MJ Notch Companion) acompanha cada requisição em tempo real:
- Dorme tranquila (`Zzz`) enquanto aguarda chamadas da IDE
- Dá um **sustinho** ao acordar no instante em que uma requisição MCP chega
- Equipa os óculos de foco enquanto rotaciona chaves e cotas (`429` failover automático)
- Comemora com dancinha quando a resposta fecha `200 OK`, fica tonta em falhas, guarda chaves válidas no cofre e joga chaves inválidas direto na lixeira

</td>
<td width="36%" align="center" valign="middle">
  <img src="assets/kitsune-curious-peek.svg" alt="Kitsune espiando curiosa ao lado do terminal" width="260" />
</td>
</tr>
</table>

---

## Integração Nativa com Graph-Mem-Archify (Memória Persistente Anti-429)

<p align="center">
  <a href="https://github.com/santanaluiz181-cell/graph-mem-archify">
    <img src="assets/kitsune-graph-mem-bridge-banner.webp" alt="Kitsune Router conectado ao Graph-Mem-Archify Memory OS v3.0 com failover anti-429" width="100%" />
  </a>
</p>

<table>
<tr>
<td width="34%" align="center" valign="middle">
  <a href="https://github.com/santanaluiz181-cell/graph-mem-archify">
    <img src="assets/kitsune-memory-keeper-card.webp" alt="Kitsune protegendo o cubo-cofre de memoria hexagonal do Graph-Mem-Archify" width="240" />
  </a>
</td>
<td width="66%" valign="top">

O **Kitsune Router** (`http://127.0.0.1:4319/v1`) atua como o **motor de inferência resiliente (anti-429)** do pilar `@claude-mem` (`:37777`) dentro do ecossistema [**Graph-Mem-Archify v3.0**](https://github.com/santanaluiz181-cell/graph-mem-archify), que reúne 5 pilares locais sem Docker e sem chaves externas obrigatórias:

1. **Graphify AST** (`.graphify.json`): grafo determinístico de símbolos e centralidade (`0` tokens de LLM).
2. **`@claude-mem` (`:37777`)**: observer de memória persistente entre sessões, alimentado direto pelo Kitsune Router.
3. **Archify HTML5** (`.archify/architecture.html`): diagramas interativos gerados a partir do grafo.
4. **TokenEconomizer**: poda de ferramentas, micro-skills locais e loop guard.
5. **Memory OS (7 camadas)**: SQLite WAL + FTS5 com score Bayesiano, Fabric cross-session, Wiki SHA-256 incremental e Ground Truth.

Com o algoritmo `interleaveCandidatesBySlot` (round-robin entre provedores em `src/domain/router_engine.ts`), o Kitsune nunca insiste em um slot esgotado: se um provedor bate HTTP `429`, a gravação de observações, decisões, fatos FTS5 e resumos de sessão salta automaticamente para o próximo provedor saudável.

</td>
</tr>
</table>

### Configuração do Observer (`~/.claude-mem/settings.json`)

Use o snippet sanitizado abaixo (sem chaves reais; o Kitsune usa as credenciais cifradas no cofre DPAPI):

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

### Executar o Pipeline Completo

```powershell
# 1. Suba o Kitsune Router na porta 4319 (com slots do cofre DPAPI)
npm start

# 2. Indexe o repositório no Graph-Mem-Archify v3.0 (AST + @claude-mem + Archify HTML5)
node /caminho/para/graph-mem-archify/src/cli.mjs . --project MeuProjeto --out .archify/architecture.html
```

> [!TIP]
> **Fallback extremo sem cotas (Offline Memory Queue):** se todos os provedores entrarem em cooldown `429` ao mesmo tempo, o `graph-mem-archify` oferece uma fila append-only em disco (`.memory-os/offline_queue.md`, `0` tokens) com bloqueio de segredos/CPF (`SecurityGuard`) e replay com deduplicação:
> `node /caminho/para/graph-mem-archify/src/cli.mjs queue add --project MeuProjeto --title "..." --text "..."` e depois `queue replay --port 37777` (ou `--local-only` no SQLite FTS5).

---

## Arquitetura (`Núcleo Hexagonal + Loopback MCP Relay`)

```mermaid
flowchart LR
    IDE["Antigravity / Codex / Cliente OpenAI"] -->|stdio JSON-RPC| MCP["McpServerAdapter"]
    IDE -->|POST /v1/chat/completions| HTTP["HttpGatewayAdapter (:4319)"]
    GMA["Graph-Mem-Archify / @claude-mem (:37777)"] -->|POST /v1/chat/completions| HTTP
    MCP -->|POST /api/internal/event| HTTP
    HTTP -->|SSE /api/events| PILL["Compact Pill HUD (/?mode=pill)"]
    MCP --> ORCH["RouterOrchestrator"]
    HTTP --> ORCH
    ORCH --> PG["PrivacyGuard + Motor Anti-429 (Round-Robin)"]
    PG -->|NVIDIA NIM| NIM["OpenAICompatAdapter (qwen4-35b / nemotron-3.5)"]
    PG -->|Google AI Studio / OAuth| GEM["GeminiApiAdapter (gemini-3.1-flash-lite / gemma-4 / 3.8)"]
    PG -->|OpenRouter| ORT["OpenAICompatAdapter (particle-1:free / flint:free)"]
    PG -->|Pollinations / Freebuff| POL["OpenAICompatAdapter (/openai zero-key)"]
    PG -->|Claude| ANT["AnthropicAdapter (/v1/messages)"]
    PG -->|DeepSeek / WusRouter / Ollama| OAI["OpenAICompatAdapter (/v1/chat/completions)"]
    ORCH --> VAULT["Cofre Criptografado Windows DPAPI"]
    ORCH --> SQLITE["Ledger SQLite de Custos e Auditoria"]
```

---

## Provedores e Planos Suportados

| Provider ID | Conexão de Conta / Plano | Destaques do Catálogo Vivo | PrivacyGuard |
| :--- | :--- | :--- | :--- |
| `nvidia` | Chave NVIDIA NIM / Build API | `nvidia/qwen4-35b-a3b`, `nvidia/nemotron-3.5-super-vl-120b-a12b`, `nvidia/nemotron-3.5-lightning-30b-a3b`, `nvidia/nemotron-3-ultra-550b-a55b` | Apenas `public` |
| `google-ai-studio` | Chaves Google AI Studio (rotação multi-slot gratuita/paga) | `gemini-3.1-flash-lite`, `gemma-4-26b-a4b-it`, `gemini-3.8-pro`, `gemini-4-hydrogen`, `gemini-4-argon` | Apenas `public` |
| `google-oauth` | Conta Google vinculada (`ya29...` / Gemini CLI OAuth) | `gemini-3.8-pro`, `gemini-3.5-flash`, `gemini-deep-research` | Apenas `public` |
| `openrouter` | Chave OpenRouter (suporta tiers `:free`) | `openrouter/particle-ai/particle-1:free`, `openrouter/openrouter/free`, `openrouter/nvidia/nemotron-3.5-lightning:free`, `openrouter/recursive/flint-v1.1:free` | Apenas `public` |
| `freebuff` | Pollinations Zero-Key (`https://text.pollinations.ai/openai`) | `freebuff/codebuff-deepseek-open` (upstream `openai`, sem chave) | Apenas `public` |
| `anthropic` | Chave Claude Console ou token OAuth | `anthropic/claude-sonnet-4-5`, `anthropic/claude-opus-4` | Apenas `public` |
| `deepseek` | Chave DeepSeek Platform | `deepseek/deepseek-chat` (V3), `deepseek/deepseek-reasoner` (R1) | Apenas `public` |
| `wusrouter` | Gateway OpenAI-compatível (`https://wusrouter.com/v1`) | Modelos configurados no slot WusRouter | Apenas `public` |
| `ollama` | Motor local 100% offline (`127.0.0.1:11434`) | `ollama/qwen2.5-coder:14b` + modelos locais | **`confidential` e `public`** |

> [!NOTE]
> **Aviso Técnico sobre o Free Buffer / Pollinations (`freebuff`)**: O slot `freebuff` agora roteia por padrão para o endpoint comunitário zero-key da Pollinations (`https://text.pollinations.ai/openai`) com sanitização automática de anúncios e fallback para `reasoning_content` / `reasoning`. Por ser um recurso público compartilhado, está sujeito a limites de taxa e instabilidades temporárias. Use-o como contingência somado aos seus slots NVIDIA, Google AI Studio, OpenRouter e Ollama.

---

## Como Começar Rápido

### 1. Suba o Painel e o Gateway Local

```bash
npm start
```

Abra **`http://127.0.0.1:4319`** (painel completo) ou **`http://127.0.0.1:4319/?mode=pill`** (modo Pílula Compacta).
No Windows, você também pode abrir a pílula direto pelo terminal:

```bash
node src/cli.ts hud
```

### 2. Conecte no Antigravity (`mcp_config.json`)

Adicione o `kitsune-router` no arquivo `mcp_config.json` do Antigravity / Codex / Claude Desktop:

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

Quando o servidor MCP inicia:
1. Verifica se a porta `127.0.0.1:4319` já está ativa. Se estiver livre, sobe o gateway HTTP junto; se já estiver aberta, retransmite os eventos em tempo real para a HUD ativa.
2. Abre automaticamente a Compact Pill HUD no Windows (use `--no-hud` ou `KITSUNE_NO_HUD=1` em ambientes sem interface gráfica).
3. Libera 8 ferramentas táticas no MCP:
   - **`kitsune_route_prompt`**: roteamento inteligente com failover 429 e proteção de privacidade.
   - **`kitsune_status`**: telemetria em tempo real de slots ativos, saúde e cooldowns.
   - **`kitsune_list_slots`**: lista slots configurados com máscaras de segurança nos tokens.
   - **`kitsune_toggle_slot`**: liga ou desliga chaves e provedores específicos sob demanda.
   - **`kitsune_list_models`**: cataloga modelos disponíveis entre Gemini, Claude, DeepSeek e locais.
   - **`kitsune_open_pill`**: aciona o floating Compact Pill HUD no desktop.
   - **`kitsune_list_workspace_files`**: varre árvore de arquivos e diretórios de projetos Antigravity.
   - **`kitsune_read_workspace_file`**: lê trechos de arquivos com paginação cirúrgica (StartLine/EndLine).
   - **`kitsune_write_workspace_file`**: cria ou aplica modificações pontuais diretamente nos arquivos locais.

### 3. Fluxo Econômico de Tokens & Menu Interativo (Gemini 3.8 Flash Low vs Kitsune MCP)

Ao operar no **Gemini 3.8 Flash** com raciocínio baixo (`low`) ou ao iniciar tarefas com alta demanda de tokens/cota, o assistente aciona a caixa interativa de múltipla escolha (`ask_question`):

1. **Ligar Kitsune Router MCP**:
   - **Decisão do Usuário**: Ligar MCP (Usar as APIs rotativas do Kitsune Router).
   - **Estado do Servidor**: `POST /api/config/mcp-toggle` acionado → `mcpEnabled: true`.
   - **Comportamento Atual**: As chamadas são distribuídas entre os slots do cofre (Google AI Studio, WusRouter, NVIDIA, FreeBuffer, Ollama) com failover 429 automático, sem consumir cota da IDE.

2. **Desligar MCP**:
   - **Decisão do Usuário**: Desligar MCP (Usar o Gemini 3.8 Flash Low nativo da IDE Antigravity).
   - **Estado do Servidor**: `POST /api/config/mcp-toggle` acionado → `mcpEnabled: false`.
   - **Comportamento Atual**: Zero chamadas para o MCP Kitsune Router. Todas as execuções, leituras e escritas rodam diretamente pelo modelo nativo da IDE.

> **Rodapé de Feedback Contínuo**:
> O assistente reporta o estado no encerramento da resposta e permite ao operador alternar instantaneamente a qualquer momento dizendo "ligar MCP" ou "desligar MCP".

### 4. Conecte Contas e Chaves no Cofre DPAPI

Na seção **`03 // COFRE DPAPI`** do painel:
- **Importar sessao Gemini CLI**: importa com 1 clique seu token OAuth local (`~/.gemini/oauth_creds.json`) direto para o cofre criptografado do Windows (DPAPI), sem nunca expor segredos em texto puro na rede.
- **Abrir login oficial**: abre Google Account, Gemini Web (`3.8 Pro` / `Deep Research`), Claude Console ou DeepSeek Platform no seu navegador padrão.
- **Sincronização local em lote**: execute `node scripts/import_mj_keys.ts` para importar e cifrar chaves locais diretamente no cofre DPAPI sem nunca salvá-las em texto puro no repositório.

---

## Testes e Portões de Qualidade

```bash
npm test
npm run test:coverage
npm run audit:gates
```

- Zero dependências externas em produção: roda 100% sobre APIs nativas do Node.js >= 24 (`node:sqlite`, `node:http`, `node:crypto`).
- Arquitetura hexagonal validada por script (`domain -> ports -> app -> adapters`), máximo de `520` linhas por módulo, `60` linhas por função e grafo de dependências acíclico.
