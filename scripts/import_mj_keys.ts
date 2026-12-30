// Script seguro de importacao e normalizacao de chaves do Meu Amigo Jornalista no Cofre DPAPI do Kitsune Router
import { readFileSync, existsSync } from 'node:fs';
import { DpapiVaultAdapter, resolveKitsuneDataDir } from '../src/adapters/dpapi_vault_adapter.ts';

const GEMINI_LIVE_MODELS = [
  'gemini-3.1-flash-lite',
  'gemma-4-26b-a4b-it',
  'gemini-3.5-flash-lite',
  'gemini-3.5-flash'
];
const OPENROUTER_LIVE_MODELS = [
  'openrouter/particle-ai/particle-1:free',
  'openrouter/openrouter/free',
  'openrouter/nvidia/nemotron-3.5-lightning:free',
  'openrouter/nvidia/nemotron-3.5-super-vl:free',
  'openrouter/recursive/flint-v1.1:free'
];
const NVIDIA_LIVE_MODELS = [
  'nvidia/qwen4-35b-a3b',
  'nvidia/nemotron-3.5-super-vl-120b-a12b',
  'nvidia/nemotron-3.5-lightning-30b-a3b'
];
const EXTRA_GEMINI_IDS = [
  'google-ai-studio-mwk46207',
  'google-ai-studio-mwk46ktr',
  'google-ai-studio-mwk48uhx'
];
const DISABLE_IDS = [
  'google-ai-studio-mwk45ksc',
  'codebuff-community',
  'deepseek-mj',
  'anthropic-mj'
];

function parseEnvFile(envPath: string): Map<string, string> {
  const envVars = new Map<string, string>();
  const lines = readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.+?)\s*$/);
    if (!match) continue;
    const val = match[2].replace(/^["']|["']$/g, '').trim();
    if (val) envVars.set(match[1], val);
  }
  return envVars;
}

async function resetHealthy(vault: DpapiVaultAdapter, id: string): Promise<void> {
  const meta = vault.getSlotMetadata(id);
  if (!meta) return;
  await vault.updateSlotMetadata({
    ...meta,
    cooldownUntilMs: 0,
    consecutiveFailures: 0,
    authInvalid: false,
    lastError: null
  });
}

async function importMjKeys(): Promise<void> {
  const envPath = 'C:/Users/tharcio/Downloads/meu-amigo-jornalista/.env';
  if (!existsSync(envPath)) {
    console.error('Arquivo .env do Meu Amigo Jornalista nao encontrado em:', envPath);
    return;
  }

  const dataDir = resolveKitsuneDataDir(undefined);
  console.log('Cofre DPAPI alvo:', dataDir);
  const vault = new DpapiVaultAdapter(dataDir);
  const envVars = parseEnvFile(envPath);

  const openRouterKey = [envVars.get('OPENROUTER_API_KEY'), envVars.get('ERNIE_API_KEY')]
    .find((k) => Boolean(k && k.startsWith('sk-or-')));
  if (openRouterKey) {
    await vault.upsertSlot({
      id: 'openrouter-mj-1',
      label: 'OpenRouter Free Pool MJ #1',
      provider: 'openrouter',
      tier: 'free',
      baseUrl: 'https://openrouter.ai/api',
      secret: openRouterKey,
      enabled: true,
      priority: 22,
      allowedModels: OPENROUTER_LIVE_MODELS
    });
    await resetHealthy(vault, 'openrouter-mj-1');
    console.log(`Slot ativo: openrouter-mj-1 (${openRouterKey.slice(0, 6)}...${openRouterKey.slice(-4)})`);
  }

  const nvidiaKey = envVars.get('NVIDIA_API_KEY') || envVars.get('VITE_NVIDIA_API_KEY');
  if (nvidiaKey) {
    await vault.upsertSlot({
      id: 'nvidia-nemotron-mj',
      label: 'NVIDIA Build NIM MJ (Qwen4 + Nemotron 3.5)',
      provider: 'nvidia',
      tier: 'free',
      baseUrl: 'https://integrate.api.nvidia.com',
      secret: nvidiaKey,
      enabled: true,
      priority: 20,
      allowedModels: NVIDIA_LIVE_MODELS
    });
    await resetHealthy(vault, 'nvidia-nemotron-mj');
    console.log(`Slot ativo: nvidia-nemotron-mj (${nvidiaKey.slice(0, 6)}...${nvidiaKey.slice(-4)})`);
  }

  const geminiKeys = [
    envVars.get('VITE_GEMINI_API_KEY_1') || envVars.get('GEMINI_API_KEY'),
    envVars.get('VITE_GEMINI_API_KEY_2'),
    envVars.get('VITE_GEMINI_API_KEY_3'),
    envVars.get('VITE_GEMINI_API_KEY_4')
  ].filter((k): k is string => Boolean(k && k.startsWith('AIza')));

  for (let i = 0; i < geminiKeys.length; i++) {
    const key = geminiKeys[i];
    const id = `gemini-mj-${i + 1}`;
    await vault.upsertSlot({
      id,
      label: `Google AI Studio MJ #${i + 1}`,
      provider: 'google-ai-studio',
      tier: 'free',
      baseUrl: 'https://generativelanguage.googleapis.com',
      secret: key,
      enabled: true,
      priority: 15,
      allowedModels: GEMINI_LIVE_MODELS
    });
    await resetHealthy(vault, id);
    console.log(`Slot ativo: ${id} (${key.slice(0, 4)}...${key.slice(-4)})`);
  }

  for (const id of EXTRA_GEMINI_IDS) {
    const meta = vault.getSlotMetadata(id);
    if (!meta) continue;
    await vault.updateSlotMetadata({
      ...meta,
      enabled: true,
      priority: 15,
      allowedModels: ['gemini-3.1-flash-lite', 'gemma-4-26b-a4b-it', 'gemini-3.5-flash-lite'],
      cooldownUntilMs: 0,
      consecutiveFailures: 0,
      authInvalid: false,
      lastError: null
    });
    console.log(`Slot Gemini extra normalizado: ${id}`);
  }

  await vault.upsertSlot({
    id: 'freebuff-community',
    label: 'Free Buffer / Pollinations (Zero-Key Fallback)',
    provider: 'freebuff',
    tier: 'free',
    baseUrl: 'https://text.pollinations.ai/openai',
    secret: '',
    enabled: true,
    priority: 5,
    allowedModels: ['freebuff/codebuff-deepseek-open']
  });
  await resetHealthy(vault, 'freebuff-community');
  console.log('Slot ativo: freebuff-community (Pollinations Zero-Key)');

  for (const id of DISABLE_IDS) {
    const meta = vault.getSlotMetadata(id);
    if (!meta) continue;
    await vault.updateSlotMetadata({
      ...meta,
      enabled: false,
      cooldownUntilMs: 0,
      lastError: 'Desabilitado automaticamente (sem credito ou indisponivel)'
    });
    console.log(`Slot desabilitado: ${id}`);
  }

  const currentCfg = vault.getConfig();
  await vault.saveConfig({
    ...currentCfg,
    activeModelId: 'nvidia/qwen4-35b-a3b',
    policy: 'economy',
    defaultSensitivity: 'public'
  });
  console.log('Config atualizada: policy=economy activeModelId=nvidia/qwen4-35b-a3b');
}

importMjKeys().catch((err) => {
  console.error(err);
  process.exit(1);
});
