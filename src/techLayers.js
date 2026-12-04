// "Tech Stack, Layer by Layer" afisi icin ham veriler (Blok 2).
// Logolar UYDURULMAZ: Blok 1'in kendi CDN tanimlari (data.js -> LOGOS) kullanilir.
import { LOGOS } from './data.js'

const BLOCK1 = Object.fromEntries(LOGOS.map((logo) => [logo.name, logo.src]))
// Blok 1'de olmayan araclar icin ayni CDN ailesi (thesvg / devicon)
const ICON_BASE = 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons'
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

// id -> logo URL. Blok 1'de karsiligi olanlar dogrudan LOGOS'tan gelir.
// Listede olmayanlar (orn. Llama) ICONS icindeki cizim ile gosterilir.
export const TOOL_LOGO = {
  // --- Blok 1'de de olan araclar: ayni kaynak (LOGOS) ---
  react: BLOCK1['React.js'],
  typescript: BLOCK1.TS,
  tailwind: BLOCK1['Tailwind CSS'],
  vite: BLOCK1.Vite,
  nodejs: BLOCK1['Node.js'],
  redis: BLOCK1.Redis,
  qdrant: BLOCK1.Qdrant,
  huggingface: BLOCK1['Hugging Face'],
  ghactions: BLOCK1['GitHub Actions'],
  docker: BLOCK1.Docker,
  vercel: BLOCK1.Vercel,
  deepseek: BLOCK1.DeepSeek,
  // Blok 1'de `tone: white` olan logolar beyaz kartta gorunmez -> mono surum
  cursor: `${ICON_BASE}/cursor/mono.svg`,
  copilot: `${ICON_BASE}/github-copilot/mono.svg`,

  // --- Blok 1'de olmayan araclar: ayni CDN ailesi ---
  // beyaz cizim oldugu icin devicon (siyah) surum
  nextjs: `${DEVICON}/nextjs/nextjs-original.svg`,
  python: `${ICON_BASE}/python/default.svg`,
  fastapi: `${ICON_BASE}/fastapi/default.svg`,
  // default beyaz wordmark -> mono
  go: `${ICON_BASE}/go/mono.svg`,
  graphql: `${ICON_BASE}/graphql/default.svg`,
  postgresql: `${ICON_BASE}/postgresql/default.svg`,
  mongodb: `${ICON_BASE}/mongodb/default.svg`,
  supabase: `${ICON_BASE}/supabase/default.svg`,
  kafka: `${ICON_BASE}/apache-kafka/default.svg`,
  claude: `${ICON_BASE}/claude/default.svg`,
  gemini: `${ICON_BASE}/google-gemini/default.svg`,
  mistral: `${ICON_BASE}/mistral-ai/default.svg`,
  langgraph: `${ICON_BASE}/langgraph/default.svg`,
  langchain: `${ICON_BASE}/langchain/default.svg`,
  crewai: `${ICON_BASE}/crewai/default.svg`,
  mcp: `${ICON_BASE}/model-context-protocol/mono.svg`,
  n8n: `${ICON_BASE}/n8n/default.svg`,
  milvus: `${ICON_BASE}/milvus/default.svg`,
  elasticsearch: `${ICON_BASE}/elasticsearch/default.svg`,
  neo4j: `${ICON_BASE}/neo4j/default.svg`,
  claudecode: `${ICON_BASE}/claude-code/default.svg`,
  windsurf: `${ICON_BASE}/windsurf/mono.svg`,
  replit: `${ICON_BASE}/replit/default.svg`,
  pytest: `${ICON_BASE}/pytest/default.svg`,
  jest: `${ICON_BASE}/jest/default.svg`,
  cypress: `${ICON_BASE}/cypress/default.svg`,
  argocd: `${ICON_BASE}/argocd/default.svg`,
  kubernetes: `${ICON_BASE}/kubernetes/default.svg`,
  terraform: `${ICON_BASE}/terraform/default.svg`,
  gcp: `${ICON_BASE}/google-cloud/default.svg`,
  grafana: `${ICON_BASE}/grafana/default.svg`,
  prometheus: `${ICON_BASE}/prometheus/default.svg`,
  opentelemetry: `${ICON_BASE}/opentelemetry/default.svg`,
  sentry: `${ICON_BASE}/sentry/default.svg`,
  wandb: `${ICON_BASE}/weights-and-biases/default.svg`,

  // --- Blok 1'deki araclar (ayni LOGOS / ayni CDN) ---
  javascript: BLOCK1.JS,
  html5: BLOCK1.HTML5,
  css: BLOCK1.CSS,
  bootstrap: BLOCK1['Bootstrap 5'],
  blazor: BLOCK1.Blazor,
  angular: BLOCK1.Angular,
  csharp: BLOCK1['C#'],
  dotnet: BLOCK1['.NET'],
  aspnetcore: BLOCK1['.NET Core'],
  aspnetmvc: `${DEVICON}/dot-net/dot-net-original.svg`,
  signalr: `${ICON_BASE}/azure-signalr/default.svg`,
  grpc: `${ICON_BASE}/grpc/default.svg`,
  jwt: BLOCK1.JWT,
  express: BLOCK1['Express.js'],
  sqlserver: BLOCK1.MSSQL,
  efcore: BLOCK1.EFCore,
  ollama: BLOCK1.Ollama,
  openrouter: `${ICON_BASE}/openrouter/mono.svg`,
  vitest: `${ICON_BASE}/vitest/default.svg`,
  moq: `${ICON_BASE}/moq/default.svg`,
  postman: BLOCK1.Postman,
  git: BLOCK1.Git,
  github: BLOCK1.GitHub,
  azure: BLOCK1.Azure,
  visualstudio: BLOCK1['Visual Studio'],
  vscode: BLOCK1['VS Code'],
  npm: BLOCK1.npm,
  antigravity: BLOCK1.AntiGravity,
  googleanalytics: BLOCK1['Google Analytics'],
  wpf: `${DEVICON}/dot-net/dot-net-original.svg`,
  winforms: `${DEVICON}/dot-net/dot-net-original.svg`,
  xaml: 'https://raw.githubusercontent.com/vscode-icons/vscode-icons/master/icons/file_type_xaml.svg',
  flutter: BLOCK1.Flutter,
  dart: BLOCK1.Dart,
}

// Blok 1'de react-icons ile gosterilenler (CDN'de logosu yok)
export { LuBrain as SemanticKernelIcon, LuFlaskConical as XUnitIcon } from 'react-icons/lu'

// IKONLAR: TOOL_LOGO'da karsiligi olmayan araclar icin yedek cizimler.
export const ICONS = {
  react: `<svg viewBox="0 0 40 40">
        <rect x="3" y="3" width="34" height="34" rx="7" fill="#181c24"/>
        <circle cx="20" cy="20" r="2.6" fill="#61dafb"/>
        <g fill="none" stroke="#61dafb" stroke-width="1.5">
          <ellipse cx="20" cy="20" rx="12" ry="4.6"/>
          <ellipse cx="20" cy="20" rx="12" ry="4.6" transform="rotate(60 20 20)"/>
          <ellipse cx="20" cy="20" rx="12" ry="4.6" transform="rotate(120 20 20)"/>
        </g>
      </svg>`,

  nextjs: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16" fill="#000000"/>
        <path d="M14.5 26.5V13.5L26.8 29.2" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <line x1="25.2" y1="13.5" x2="25.2" y2="22.5" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,

  typescript: `<svg viewBox="0 0 40 40">
        <rect x="4" y="4" width="32" height="32" rx="5" fill="#3178c6"/>
        <text x="27" y="30" text-anchor="end" fill="#ffffff" font-family="Inter, sans-serif" font-weight="800" font-size="16">TS</text>
      </svg>`,

  tailwind: `<svg viewBox="0 0 40 40">
        <rect x="3" y="3" width="34" height="34" rx="7" fill="#0f172a"/>
        <path d="M13 17.5c1.3-3.5 3.6-5.2 6.8-5.2 4.5 0 5.1 3.4 7.4 4 1.5.4 2.8-.2 3.8-1.8-1.3 3.5-3.6 5.2-6.8 5.2-4.5 0-5.1-3.4-7.4-4-1.5-.4-2.8.2-3.8 1.8zm-4 6.8c1.3-3.5 3.6-5.2 6.8-5.2 4.5 0 5.1 3.4 7.4 4 1.5.4 2.8-.2 3.8-1.8-1.3 3.5-3.6 5.2-6.8 5.2-4.5 0-5.1-3.4-7.4-4-1.5-.4-2.8.2-3.8 1.8z" fill="#38bdf8"/>
      </svg>`,

  vite: `<svg viewBox="0 0 40 40">
        <defs>
          <linearGradient id="viteGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#41d1ff"/>
            <stop offset="100%" stop-color="#bd34fe"/>
          </linearGradient>
        </defs>
        <path d="M33 9L20.6 33.5c-.3.6-1.1.6-1.4 0L7 9c-.4-.7.2-1.5 1-1.3l12 2.2c.2 0 .4 0 .6 0l11.4-2.2c.8-.2 1.4.6 1 1.3z" fill="url(#viteGrad)"/>
        <path d="M25.5 6.5L17.2 8.2c-.3.1-.5.3-.5.6l-.6 9.6c0 .4.4.7.8.6l2.4-.6c.5-.1.9.3.8.8l-.7 3.7c-.1.5.3.9.8.8l1.5-.5c.5-.2.9.3.8.8l-1.2 5.9c-.1.5.5.8.9.4l8.4-14.2c.3-.5-.1-1.1-.7-1l-2.6.5c-.5.1-.9-.4-.7-.9l1.8-6.4c.2-.5-.3-1-.8-.9z" fill="#ffea83"/>
      </svg>`,

  nodejs: `<svg viewBox="0 0 40 40">
        <polygon points="20,4 34,12 34,28 20,36 6,28 6,12" fill="none" stroke="#5fa04e" stroke-width="2.4"/>
        <text x="20" y="22.5" text-anchor="middle" fill="#43853d" font-family="Inter, sans-serif" font-weight="800" font-size="9.5">JS</text>
      </svg>`,

  python: `<svg viewBox="0 0 40 40">
        <path d="M19.8 6c-6.2 0-5.8 2.7-5.8 2.7v2.8h6v1H11.5S7 12 7 18.4c0 6.4 3.9 6.2 3.9 6.2h2.3v-3s-.1-3.9 3.8-3.9h6.5s3.6.1 3.6-3.5V9.6S27.7 6 19.8 6zm-3.5 2.1a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" fill="#3776ab"/>
        <path d="M20.2 34c6.2 0 5.8-2.7 5.8-2.7v-2.8h-6v-1h8.5s4.5.5 4.5-5.9c0-6.4-3.9-6.2-3.9-6.2h-2.3v3s.1 3.9-3.8 3.9h-6.5s-3.6-.1-3.6 3.5v4.6S12.3 34 20.2 34zm3.5-2.1a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4z" fill="#ffd343"/>
      </svg>`,

  fastapi: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16" fill="#009688"/>
        <polygon points="21.5,9 12.5,21.5 19.5,21.5 18.2,31 27.5,18.5 20.5,18.5" fill="#ffffff"/>
      </svg>`,

  go: `<svg viewBox="0 0 40 40">
        <text x="20" y="25" text-anchor="middle" fill="#00add8" font-family="Inter, sans-serif" font-weight="900" font-style="italic" font-size="17">GO</text>
        <line x1="5" y1="18" x2="10" y2="18" stroke="#00add8" stroke-width="2" stroke-linecap="round"/>
        <line x1="4" y1="22" x2="9" y2="22" stroke="#00add8" stroke-width="2" stroke-linecap="round"/>
      </svg>`,

  graphql: `<svg viewBox="0 0 40 40">
        <polygon points="20,6 32,13 32,27 20,34 8,27 8,13" fill="none" stroke="#e10098" stroke-width="1.8"/>
        <polygon points="20,6 32,27 8,27" fill="none" stroke="#e10098" stroke-width="1.6"/>
        <circle cx="20" cy="6" r="2.4" fill="#e10098"/>
        <circle cx="32" cy="13" r="2.4" fill="#e10098"/>
        <circle cx="32" cy="27" r="2.4" fill="#e10098"/>
        <circle cx="20" cy="34" r="2.4" fill="#e10098"/>
        <circle cx="8" cy="27" r="2.4" fill="#e10098"/>
        <circle cx="8" cy="13" r="2.4" fill="#e10098"/>
      </svg>`,

  postgresql: `<svg viewBox="0 0 40 40">
        <path d="M26 11c-2.5-2.5-6.8-2.5-9.5-.8-2.7-1.7-7-1.7-9.5.8-3 3-2.5 9 1 13 2 2.2 4.5 2.5 5.5 2v6.5c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5V26c1.5.5 4.5 0 6.5-2 3.5-4 4-10 1-13z" fill="#336791"/>
        <circle cx="14" cy="16" r="1.4" fill="#ffffff"/>
        <circle cx="21" cy="16" r="1.4" fill="#ffffff"/>
        <path d="M17.5 19v9.5c0 1.8 1.5 3 3 3s2.5-1.2 2.5-2.5" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`,

  mongodb: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16" fill="#001e2b"/>
        <path d="M20 7c-3.5 4.2-6 8.6-6 13.5 0 4.5 2.8 7.8 5.4 9.5l.6 3.5.6-3.5c2.6-1.7 5.4-5 5.4-9.5 0-4.9-2.5-9.3-6-13.5z" fill="#00ed64"/>
        <line x1="20" y1="11" x2="20" y2="31" stroke="#00684a" stroke-width="1.2"/>
      </svg>`,

  redis: `<svg viewBox="0 0 40 40">
        <polygon points="20,25 33,20 20,15 7,20" fill="#a41e11"/>
        <polygon points="20,21 33,16 20,11 7,16" fill="#d82c20"/>
        <polygon points="20,17 33,12 20,7 7,12" fill="#ff4438"/>
        <circle cx="20" cy="11.5" r="1.8" fill="#ffffff"/>
        <polygon points="14,12 16,11 16,13" fill="#ffffff"/>
      </svg>`,

  supabase: `<svg viewBox="0 0 40 40">
        <path d="M22.2 33.4c-.8 1-2.5.4-2.5-.9V21.5h11.5c1.5 0 2.3 1.7 1.4 2.9L22.2 33.4z" fill="#3ecf8e"/>
        <path d="M17.8 6.6c.8-1 2.5-.4 2.5.9v11H8.8c-1.5 0-2.3-1.7-1.4-2.9L17.8 6.6z" fill="#249361"/>
      </svg>`,

  kafka: `<svg viewBox="0 0 40 40">
        <circle cx="15" cy="20" r="4" fill="none" stroke="#111827" stroke-width="2.2"/>
        <circle cx="15" cy="9" r="2.8" fill="none" stroke="#111827" stroke-width="2"/>
        <circle cx="15" cy="31" r="2.8" fill="none" stroke="#111827" stroke-width="2"/>
        <circle cx="26" cy="13" r="2.8" fill="none" stroke="#111827" stroke-width="2"/>
        <circle cx="26" cy="27" r="2.8" fill="none" stroke="#111827" stroke-width="2"/>
        <line x1="15" y1="12" x2="15" y2="16" stroke="#111827" stroke-width="2"/>
        <line x1="15" y1="24" x2="15" y2="28" stroke="#111827" stroke-width="2"/>
        <line x1="18.5" y1="18" x2="23.5" y2="14.5" stroke="#111827" stroke-width="2"/>
        <line x1="18.5" y1="22" x2="23.5" y2="25.5" stroke="#111827" stroke-width="2"/>
      </svg>`,

  claude: `<svg viewBox="0 0 40 40">
        <g stroke="#d97757" stroke-width="2.4" stroke-linecap="round">
          <line x1="20" y1="7" x2="20" y2="33"/>
          <line x1="7" y1="20" x2="33" y2="20"/>
          <line x1="10.8" y1="10.8" x2="29.2" y2="29.2"/>
          <line x1="29.2" y1="10.8" x2="10.8" y2="29.2"/>
          <line x1="14.5" y1="8.2" x2="25.5" y2="31.8"/>
          <line x1="25.5" y1="8.2" x2="14.5" y2="31.8"/>
        </g>
        <circle cx="20" cy="20" r="3" fill="#ffffff"/>
      </svg>`,

  gemini: `<svg viewBox="0 0 40 40">
        <defs>
          <linearGradient id="gemGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#4285f4"/>
            <stop offset="50%" stop-color="#9b72cb"/>
            <stop offset="100%" stop-color="#d96570"/>
          </linearGradient>
        </defs>
        <path d="M20 5c.6 8.2 6.8 14.4 15 15-8.2.6-14.4 6.8-15 15-.6-8.2-6.8-14.4-15-15 8.2-.6 14.4-6.8 15-15z" fill="url(#gemGrad)"/>
      </svg>`,

  llama: `<svg viewBox="0 0 40 40">
        <path d="M12.5 26.5c-3.5 0-5.5-2.5-5.5-5.8 0-3.7 2.8-7.2 6.3-7.2 2.8 0 4.8 2 6.7 5.2 1.9-3.2 3.9-5.2 6.7-5.2 3.5 0 6.3 3.5 6.3 7.2 0 3.3-2 5.8-5.5 5.8-2.5 0-4.4-1.6-7.5-6.2-3.1 4.6-5 6.2-7.5 6.2z" fill="none" stroke="#0668e1" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,

  mistral: `<svg viewBox="0 0 40 40">
        <rect x="8" y="9" width="4.8" height="4.8" fill="#f7d046"/>
        <rect x="27.2" y="9" width="4.8" height="4.8" fill="#f7d046"/>
        <rect x="8" y="13.8" width="9.6" height="4.8" fill="#f2a73b"/>
        <rect x="22.4" y="13.8" width="9.6" height="4.8" fill="#f2a73b"/>
        <rect x="8" y="18.6" width="24" height="4.8" fill="#ee792f"/>
        <rect x="8" y="23.4" width="4.8" height="4.8" fill="#eb5829"/>
        <rect x="17.6" y="23.4" width="4.8" height="4.8" fill="#eb5829"/>
        <rect x="27.2" y="23.4" width="4.8" height="4.8" fill="#eb5829"/>
        <rect x="6.5" y="28.2" width="7.8" height="4" fill="#e13f29"/>
        <rect x="25.7" y="28.2" width="7.8" height="4" fill="#e13f29"/>
      </svg>`,

  deepseek: `<svg viewBox="0 0 40 40">
        <path d="M9 22c0-7 5.8-12 13-12 5.5 0 9.5 3.2 10.5 7.5-2.5-1.2-5-.8-6.5.8 1.5 4.2-1.8 9.2-7.5 9.7-4.5.4-8.5-2.2-9.5-6z" fill="#4d6bfe"/>
        <path d="M7 18c2.2 0 3.8 1.5 4 3.5-2.2.5-3.8-.8-4-3.5z" fill="#4d6bfe"/>
        <circle cx="24" cy="15.5" r="1.3" fill="#ffffff"/>
      </svg>`,

  langgraph: `<svg viewBox="0 0 40 40">
        <rect x="4" y="4" width="32" height="32" rx="8" fill="#1c3c3c"/>
        <circle cx="14" cy="14" r="3" fill="#ffffff"/>
        <circle cx="26" cy="14" r="3" fill="#4ade80"/>
        <circle cx="14" cy="26" r="3" fill="#4ade80"/>
        <circle cx="26" cy="26" r="3" fill="#ffffff"/>
        <path d="M17 14h6M26 17v6M23 26h-6M14 23v-6" stroke="#ffffff" stroke-width="1.8"/>
      </svg>`,

  langchain: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16" fill="#1c3c3c"/>
        <path d="M15 22l-2-2a3.5 3.5 0 015-5l2 2M25 18l2 2a3.5 3.5 0 01-5 5l-2-2" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="17" y1="23" x2="23" y2="17" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,

  crewai: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="15" fill="#fff1f0"/>
        <path d="M14 25c0-5 3-10 8-10 3 0 5 2 5 5 0 3.5-3 6-7 6h-6z" fill="#ff5a50"/>
        <circle cx="21" cy="18" r="1.4" fill="#ffffff"/>
      </svg>`,

  mcp: `<svg viewBox="0 0 40 40">
        <path d="M11 26V14a3.5 3.5 0 017 0v11a3.5 3.5 0 007 0V14a3.5 3.5 0 017 0v6" fill="none" stroke="#111827" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="32" cy="22" r="2.2" fill="#111827"/>
      </svg>`,

  n8n: `<svg viewBox="0 0 40 40">
        <rect x="4" y="4" width="32" height="32" rx="8" fill="#ea4b71"/>
        <circle cx="11" cy="20" r="2.5" fill="none" stroke="#ffffff" stroke-width="2"/>
        <circle cx="20" cy="20" r="2.5" fill="none" stroke="#ffffff" stroke-width="2"/>
        <circle cx="29" cy="14" r="2.5" fill="none" stroke="#ffffff" stroke-width="2"/>
        <circle cx="29" cy="26" r="2.5" fill="none" stroke="#ffffff" stroke-width="2"/>
        <path d="M13.5 20h4M22.5 20l4.5-4.5M22.5 20l4.5 4.5" stroke="#ffffff" stroke-width="2"/>
      </svg>`,

  qdrant: `<svg viewBox="0 0 40 40">
        <polygon points="20,6 32,13 32,27 20,34 8,27 8,13" fill="#dc244c"/>
        <polygon points="20,12 27,16 27,24 20,28 13,24 13,16" fill="#ffffff"/>
        <polygon points="20,19 27,24 27,31 20,27" fill="#991b36"/>
      </svg>`,

  milvus: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="15" fill="#e0f7fa"/>
        <path d="M9 20c3.5-5.5 7.5-8 11-8s7.5 2.5 11 8c-3.5 5.5-7.5 8-11 8s-7.5-2.5-11-8z" fill="#00a1ea"/>
        <circle cx="20" cy="20" r="4" fill="#ffffff"/>
        <circle cx="20" cy="20" r="2" fill="#006699"/>
      </svg>`,

  elasticsearch: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="15" fill="#f3f4f6"/>
        <path d="M10 14h16a6 6 0 00-16 0z" fill="#fec514"/>
        <rect x="8" y="17.5" width="22" height="5" rx="2.5" fill="#00bfb3"/>
        <path d="M10 26h16a6 6 0 01-16 0z" fill="#343741"/>
      </svg>`,

  neo4j: `<svg viewBox="0 0 40 40">
        <circle cx="14" cy="14" r="4" fill="#018bff"/>
        <circle cx="27" cy="12" r="3.2" fill="#4ad295"/>
        <circle cx="25" cy="26" r="4.5" fill="#018bff"/>
        <circle cx="12" cy="27" r="3" fill="#ff6b6b"/>
        <line x1="17.5" y1="13.5" x2="23.8" y2="12.5" stroke="#64748b" stroke-width="1.8"/>
        <line x1="26.5" y1="15.2" x2="25.5" y2="21.5" stroke="#64748b" stroke-width="1.8"/>
        <line x1="15" y1="26.5" x2="20.5" y2="26.2" stroke="#64748b" stroke-width="1.8"/>
        <line x1="13.5" y1="18" x2="12.5" y2="24" stroke="#64748b" stroke-width="1.8"/>
      </svg>`,

  huggingface: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="14" fill="#ffd21e"/>
        <circle cx="15.5" cy="17" r="1.8" fill="#111827"/>
        <circle cx="24.5" cy="17" r="1.8" fill="#111827"/>
        <path d="M15 22c1.5 2.5 8.5 2.5 10 0" fill="none" stroke="#111827" stroke-width="2" stroke-linecap="round"/>
        <path d="M9 24c1.5-2 3.5-1.5 4 0M31 24c-1.5-2-3.5-1.5-4 0" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,

  claudecode: `<svg viewBox="0 0 40 40">
        <rect x="9" y="13" width="22" height="12" rx="2" fill="#d97757"/>
        <rect x="6" y="17" width="3" height="4" fill="#d97757"/>
        <rect x="31" y="17" width="3" height="4" fill="#d97757"/>
        <rect x="13" y="16" width="2.5" height="3" fill="#111827"/>
        <rect x="24.5" y="16" width="2.5" height="3" fill="#111827"/>
        <rect x="11" y="25" width="2.5" height="5" fill="#d97757"/>
        <rect x="16" y="25" width="2.5" height="5" fill="#d97757"/>
        <rect x="21.5" y="25" width="2.5" height="5" fill="#d97757"/>
        <rect x="26.5" y="25" width="2.5" height="5" fill="#d97757"/>
      </svg>`,

  cursor: `<svg viewBox="0 0 40 40">
        <polygon points="20,6 32,13 32,27 20,34 8,27 8,13" fill="#111827"/>
        <polygon points="20,6 32,13 20,20 8,13" fill="#4b5563"/>
        <polygon points="20,20 32,13 32,27 20,34" fill="#9ca3af"/>
        <polygon points="15,15 26,20 20,22 18,28" fill="#ffffff"/>
      </svg>`,

  copilot: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16" fill="#6e40c9"/>
        <path d="M11 21c0-4.5 4-8 9-8s9 3.5 9 8v3c0 2-1.8 3.5-4 3.5H15c-2.2 0-4-1.5-4-3.5v-3z" fill="#ffffff"/>
        <rect x="13" y="17.5" width="5.5" height="4" rx="1.5" fill="#111827"/>
        <rect x="21.5" y="17.5" width="5.5" height="4" rx="1.5" fill="#111827"/>
      </svg>`,

  windsurf: `<svg viewBox="0 0 40 40">
        <path d="M7 14l5.5 12L18 16l5.5 10L31 14" fill="none" stroke="#09b6a2" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,

  replit: `<svg viewBox="0 0 40 40">
        <rect x="9" y="8" width="11" height="8" rx="1.5" fill="#f26207"/>
        <rect x="20" y="16" width="11" height="8" rx="1.5" fill="#f26207"/>
        <rect x="9" y="24" width="11" height="8" rx="1.5" fill="#f26207"/>
      </svg>`,

  pytest: `<svg viewBox="0 0 40 40">
        <rect x="8" y="9" width="24" height="4" rx="1" fill="#0a9edc"/>
        <rect x="10" y="13" width="3.5" height="19" rx="1" fill="#0a9edc"/>
        <rect x="15.5" y="13" width="3.5" height="15" rx="1" fill="#69c8f2"/>
        <rect x="21" y="13" width="3.5" height="11" rx="1" fill="#9bdbf7"/>
        <rect x="26.5" y="13" width="3.5" height="7" rx="1" fill="#cdeefd"/>
      </svg>`,

  jest: `<svg viewBox="0 0 40 40">
        <path d="M12 15l4-6 4 5 4-5 4 6-2 11c-.5 3-3 5-6 5s-5.5-2-6-5l-2-11z" fill="#c21325"/>
        <circle cx="12" cy="14" r="2" fill="#c21325"/>
        <circle cx="20" cy="13" r="2" fill="#c21325"/>
        <circle cx="28" cy="14" r="2" fill="#c21325"/>
        <path d="M16 22c1.5 2 6.5 2 8 0" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`,

  cypress: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="15" fill="none" stroke="#17202c" stroke-width="2.5"/>
        <text x="20" y="24" text-anchor="middle" fill="#00bf88" font-family="Inter, sans-serif" font-weight="900" font-size="13">cy</text>
      </svg>`,

  ghactions: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16" fill="#2088ff"/>
        <circle cx="15" cy="15" r="3" fill="none" stroke="#ffffff" stroke-width="2"/>
        <circle cx="26" cy="15" r="3" fill="none" stroke="#ffffff" stroke-width="2"/>
        <circle cx="20" cy="26" r="3" fill="none" stroke="#ffffff" stroke-width="2"/>
        <path d="M15 18v4c0 2 2 4 4 4M26 18v4c0 2-2 4-4 4" fill="none" stroke="#ffffff" stroke-width="2"/>
      </svg>`,

  argocd: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="21" r="11" fill="#ef7b4d"/>
        <circle cx="16.5" cy="18.5" r="2.2" fill="#ffffff"/>
        <circle cx="23.5" cy="18.5" r="2.2" fill="#ffffff"/>
        <circle cx="16.5" cy="18.5" r="1" fill="#111827"/>
        <circle cx="23.5" cy="18.5" r="1" fill="#111827"/>
        <path d="M16 24c2 2 6 2 8 0" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M12 12l4 3M28 12l-4 3" stroke="#ef7b4d" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,

  docker: `<svg viewBox="0 0 40 40">
        <path d="M7 22h22c2 0 4-1.5 5-3.5-1.2-.8-2.8-.8-4 0-.3-1.5-1.3-2.5-2.5-3-.8 1.2-.8 2.8 0 4H7c0 5.5 4.2 9.5 10.5 9.5 6.8 0 11.5-3.8 13.5-9" fill="#2496ed"/>
        <rect x="10" y="17" width="3.5" height="3.2" fill="#2496ed"/>
        <rect x="14.5" y="17" width="3.5" height="3.2" fill="#2496ed"/>
        <rect x="19" y="17" width="3.5" height="3.2" fill="#2496ed"/>
        <rect x="23.5" y="17" width="3.5" height="3.2" fill="#2496ed"/>
        <rect x="14.5" y="13" width="3.5" height="3.2" fill="#2496ed"/>
        <rect x="19" y="13" width="3.5" height="3.2" fill="#2496ed"/>
        <rect x="19" y="9" width="3.5" height="3.2" fill="#2496ed"/>
      </svg>`,

  kubernetes: `<svg viewBox="0 0 40 40">
        <polygon points="20,5 33,11 36,24 27,34 13,34 4,24 7,11" fill="#326ce5"/>
        <circle cx="20" cy="20" r="6" fill="none" stroke="#ffffff" stroke-width="2"/>
        <circle cx="20" cy="20" r="2" fill="#ffffff"/>
        <g stroke="#ffffff" stroke-width="2" stroke-linecap="round">
          <line x1="20" y1="9" x2="20" y2="14"/>
          <line x1="20" y1="26" x2="20" y2="31"/>
          <line x1="10" y1="15" x2="14.5" y2="17.5"/>
          <line x1="25.5" y1="22.5" x2="30" y2="25"/>
          <line x1="30" y1="15" x2="25.5" y2="17.5"/>
          <line x1="14.5" y1="22.5" x2="10" y2="25"/>
        </g>
      </svg>`,

  terraform: `<svg viewBox="0 0 40 40">
        <polygon points="14,7 22,11.5 22,20.5 14,16" fill="#7b42bc"/>
        <polygon points="23.5,11.5 31.5,7 31.5,16 23.5,20.5" fill="#5c4ee5"/>
        <polygon points="14,18 22,22.5 22,31.5 14,27" fill="#7b42bc"/>
        <polygon points="5,12.5 12.5,17 12.5,26 5,21.5" fill="#7b42bc"/>
      </svg>`,

  gcp: `<svg viewBox="0 0 40 40">
        <path d="M24.5 15.5a7.5 7.5 0 00-13.5 2A5.5 5.5 0 0012.5 28h15a6 6 0 00-3-12.5z" fill="none" stroke="#4285f4" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M13 13.5a7.5 7.5 0 0111.5 2" fill="none" stroke="#ea4335" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M8.5 22a5.5 5.5 0 012.5-4.5" fill="none" stroke="#fbbc05" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M12.5 28h15" fill="none" stroke="#34a853" stroke-width="3.2" stroke-linecap="round"/>
      </svg>`,

  vercel: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16" fill="#000000"/>
        <polygon points="20,10 29,26 11,26" fill="#ffffff"/>
      </svg>`,

  grafana: `<svg viewBox="0 0 40 40">
        <path d="M21 8c-7 0-12 5.2-12 12s5 12 11.5 12c5.5 0 9.5-3.8 9.5-8.8 0-4.2-3.2-7.2-7-7.2-3 0-5.2 2.2-5.2 4.8 0 2 1.4 3.4 3.2 3.4 1.4 0 2.4-1 2.4-2.2" fill="none" stroke="#f46800" stroke-width="3" stroke-linecap="round"/>
        <circle cx="29" cy="11" r="2" fill="#f46800"/>
      </svg>`,

  prometheus: `<svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="15" fill="#e6522c"/>
        <path d="M14 23c0-4 2.5-7 6-11 3.5 4 6 7 6 11 0 2.5-2.5 4-6 4s-6-1.5-6-4z" fill="#ffffff"/>
        <rect x="13" y="28" width="14" height="2.2" rx="1" fill="#ffffff"/>
      </svg>`,

  opentelemetry: `<svg viewBox="0 0 40 40">
        <circle cx="26" cy="14" r="5" fill="none" stroke="#425cc7" stroke-width="2.5"/>
        <line x1="12" y1="28" x2="22" y2="18" stroke="#f5a800" stroke-width="3" stroke-linecap="round"/>
        <circle cx="11" cy="29" r="3" fill="#425cc7"/>
      </svg>`,

  sentry: `<svg viewBox="0 0 40 40">
        <rect x="4" y="4" width="32" height="32" rx="8" fill="#362d59"/>
        <path d="M20 10l10 17.5h-4.5c0-5.5-4.5-10-10-10V15c6.8 0 12.2 5.4 12.2 12.5H30L20 10z" fill="#ffffff"/>
        <path d="M13 22.5a5 5 0 015 5h-2.5a2.5 2.5 0 00-2.5-2.5v-2.5z" fill="#ffffff"/>
        <circle cx="11.5" cy="27.5" r="1.6" fill="#ffffff"/>
      </svg>`,

  wandb: `<svg viewBox="0 0 40 40">
        <rect x="4" y="4" width="32" height="32" rx="8" fill="#17191e"/>
        <circle cx="13" cy="14" r="1.8" fill="#ffbe00"/>
        <circle cx="19" cy="14" r="1.8" fill="#ffbe00"/>
        <circle cx="25" cy="14" r="1.8" fill="#ffbe00"/>
        <circle cx="13" cy="20" r="1.8" fill="#ffbe00"/>
        <circle cx="19" cy="20" r="1.8" fill="#ffffff"/>
        <circle cx="25" cy="20" r="1.8" fill="#ffbe00"/>
        <circle cx="13" cy="26" r="1.8" fill="#ffbe00"/>
        <circle cx="19" cy="26" r="1.8" fill="#ffbe00"/>
        <circle cx="25" cy="26" r="1.8" fill="#ffbe00"/>
      </svg>`,
}

// 11 katmanli mimari (Almanca metinler): diamondCenterX degerleri merdiveni verir.
export const LAYERS = [
  {
    id: 'frontend',
    title: 'Frontend',
    theme: 'cream',
    diamondCenterX: 736,
    summary: 'Die Ebene, die Nutzer im Browser oder auf dem Smartphone direkt sehen und bedienen.',
    leftTools: [
      { id: 'react', name: 'React', role: 'Komponentenbasierte UI-Bibliothek', desc: 'Erstellt dynamische Web-Apps mit State-Management und wiederverwendbaren Komponenten.' },
      { id: 'typescript', name: 'TypeScript', role: 'Typsicheres JavaScript', desc: 'Senkt die Fehlerquote in großen Frontend- und Backend-Projekten durch statische Typprüfung.' },
      { id: 'tailwind', name: 'Tailwind CSS', displayName: 'Tailwind CSS', role: 'Utility-first-CSS-Framework', desc: 'Erleichtert schnelle, konsistente und vollständig responsive Designs.' },
      { id: 'vite', name: 'Vite', role: 'Moderner Frontend-Build-Tool', desc: 'Bietet sofortigen Dev-Server-Start und extrem schnelles HMR (Hot Module Replacement).' },
      { id: 'javascript', name: 'JavaScript', role: 'Programmiersprache des Webs', desc: 'Basis für interaktive Oberflächen und moderne Webanwendungen im Browser.' },
      { id: 'html5', name: 'HTML5', role: 'Semantische Auszeichnungssprache', desc: 'Strukturiert Seiten standardkonform und sorgt für Barrierefreiheit und Medienunterstützung.' },
      { id: 'css', name: 'CSS', role: 'Sprache für Stil und Layout', desc: 'Definiert responsive Layouts, Animationen und Theming im Browser.' },
      { id: 'bootstrap', name: 'Bootstrap 5', role: 'CSS-Framework mit Fertigkomponenten', desc: 'Ermöglicht mit Grid-System und Komponenten schnelle, konsistente Oberflächen.' },
      { id: 'blazor', name: 'Blazor', role: 'Web-Oberflächen mit C#', desc: 'Entwickelt interaktive Web-Apps mit C# über WebAssembly oder SignalR.' },
    ],
    rightTools: [],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    theme: 'mint',
    diamondCenterX: 650,
    summary: 'Verwaltet Geschäftslogik, Authentifizierung und die Kommunikation zwischen Client, Daten und KI.',
    leftTools: [
      { id: 'nodejs', name: 'Node.js', role: 'JavaScript-Laufzeit für Server', desc: 'Ermöglicht hochgradig nebenläufige APIs dank eventgetriebener, nicht blockierender I/O.' },
      { id: 'csharp', name: 'C#', role: 'Leitsprache des .NET-Ökosystems', desc: 'Typsicher und objektorientiert für Backend, Desktop und Spiele.' },
      { id: 'dotnet', name: '.NET', role: 'Plattformübergreifende Laufzeit', desc: 'Betreibt Web-, Desktop-, Cloud- und Service-Anwendungen auf einer Plattform.' },
      { id: 'aspnetcore', name: 'ASP.NET Core', role: 'Modernes Web-API-Framework', desc: 'Entwickelt performante, modulare Web-APIs und serverseitige Anwendungen.' },
      { id: 'aspnetmvc', name: 'ASP.NET MVC', role: 'Klassisches MVC-Web-Framework', desc: 'Erstellt serverseitig gerenderte Webanwendungen nach dem Model-View-Controller-Muster.' },
      { id: 'signalr', name: 'SignalR', role: 'Echtzeit-Kommunikationsbibliothek', desc: 'Liefert Live-Benachrichtigungen, Chats und Dashboard-Updates über WebSockets.' },
      { id: 'grpc', name: 'gRPC', role: 'Performantes RPC-Protokoll', desc: 'Ermöglicht latenzarme Kommunikation zwischen Services auf Protobuf-Basis.' },
      { id: 'jwt', name: 'JWT', role: 'Tokenbasierte Authentifizierung', desc: 'Speichert Sitzungsdaten in signierten Tokens für zustandsloses Auth.' },
      { id: 'express', name: 'Express.js', role: 'Minimalistisches Node.js-Framework', desc: 'Ermöglicht schnelle REST-APIs und Middleware-Ketten mit wenig Overhead.' },
    ],
    rightTools: [],
  },
  {
    id: 'databases',
    title: 'Datenbanken &\nCaching',
    theme: 'cream',
    diamondCenterX: 572,
    summary: 'Speichert strukturierte Daten, Dokumente, Caches und Echtzeit-Datenströme.',
    leftTools: [
      { id: 'redis', name: 'Redis', role: 'In-Memory-Cache', desc: 'Liefert Sub-Millisekunden-Latenz für Sessions, Rate-Limits, Queues und LLM-Caching.' },
      { id: 'supabase', name: 'Supabase', role: 'Open-Source Backend-as-a-Service', desc: 'Bietet PostgreSQL-Datenbank, Auth, Storage und Echtzeit-Abonnements.' },
      { id: 'sqlserver', name: 'SQL Server', role: 'Microsoft relationale Datenbank', desc: 'Speichert Daten mit hoher Konsistenz und starker Tool-Unterstützung im Enterprise-Umfeld.' },
      { id: 'efcore', name: 'EF Core', role: 'ORM (Object-Relational Mapper)', desc: 'Bildet C#-Objekte auf Tabellen ab und ermöglicht typsicheren Datenzugriff.' },
    ],
    rightTools: [
    ],
  },
  {
    id: 'llms',
    title: 'LLMs & Modell-APIs',
    theme: 'mint',
    diamondCenterX: 544,
    summary: 'Die zugrunde liegenden großen Sprachmodelle für Reasoning, Text-/Code-Generierung und multimodales Verstehen.',
    leftTools: [
      { id: 'claude', name: 'Claude', role: 'Große Sprachmodelle von Anthropic', desc: 'Stark bei tiefem Reasoning, langer Kontextanalyse und Softwareentwicklungsaufgaben.' },
      { id: 'gemini', name: 'Gemini', role: 'Multimodale Modelle von Google', desc: 'Verarbeitet Text, Bild, Audio, Video und Code in einem Modell.' },
      { id: 'ollama', name: 'Ollama', role: 'Lokale LLM-Laufzeit', desc: 'Lädt und startet Modelle mit einem Befehl auf dem eigenen Rechner oder Server.' },
      { id: 'semantickernel', name: 'Semantic Kernel', role: 'Microsoft SDK für LLM-Orchestrierung', desc: 'Verbindet Prompts, Memory und Tool-Aufrufe mit C#- und Python-Anwendungen.' },
      { id: 'openrouter', name: 'OpenRouter', role: 'Router-API für Modelle', desc: 'Zugriff auf Modelle vieler Anbieter über eine API inklusive Kostenkontrolle.' },
    ],
    rightTools: [
      { id: 'deepseek', name: 'DeepSeek', role: 'Offene, reasoning- und codeorientierte Modelle', desc: 'Bekannt für effiziente Inferenz sowie starke Mathe- und Coding-Leistung.' },
    ],
  },
  {
    id: 'agents',
    title: 'Agents &\nOrchestration',
    theme: 'cream',
    diamondCenterX: 484,
    summary: 'Orchestrierungsebene, die LLMs Tool-Nutzung, Gedächtnis und mehrstufige autonome Workflows gibt.',
    leftTools: [
    ],
    rightTools: [
    ],
  },
  {
    id: 'rag',
    title: 'RAG & Vektorsuche',
    theme: 'mint',
    diamondCenterX: 416,
    summary: 'Informationszugriffsebene, die Dokumente semantisch indexiert und Modellen aktuellen Kontext liefert.',
    leftTools: [
      { id: 'qdrant', name: 'Qdrant', role: 'Vektordatenbank auf Rust-Basis', desc: 'Bietet schnelle semantische Ähnlichkeitssuche und erweiterte Metadatenfilter.' },
    ],
    rightTools: [
      { id: 'huggingface', name: 'Hugging Face', role: 'Open-Source-Hub für Modelle & Embeddings', desc: 'Zentrales Ökosystem für tausende Embedding-Modelle, Datensätze und Transformer.' },
    ],
  },
  {
    id: 'coding',
    title: 'KI-Coding-Assistenten',
    theme: 'cream',
    diamondCenterX: 382,
    summary: 'KI-Entwicklungstools, die Coding, Debugging und Architektur beschleunigen.',
    leftTools: [
      { id: 'claudecode', name: 'Claude Code', role: 'Agentisches Coding im Terminal', desc: 'Versteht das gesamte Repository und bearbeitet Dateien direkt per Kommandozeile.' },
      { id: 'cursor', name: 'Cursor', role: 'AI-native Code-Editor', desc: 'Indiziert den Projektkontext für intelligente Multi-Datei-Änderungen und Autovervollständigung.' },
    ],
    rightTools: [
      { id: 'copilot', name: 'GitHub Copilot', displayName: 'GitHub<br/>Copilot', role: 'KI-Assistent mit GitHub-Integration', desc: 'Liefert Inline-Vorschläge, Chat und Unterstützung bei Pull-Request-Reviews.' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing & CI/CD',
    theme: 'mint',
    diamondCenterX: 294,
    summary: 'Automatisierte Tests zur Qualitätssicherung und sichere CI/CD-Pipelines.',
    leftTools: [],
    rightTools: [
      { id: 'ghactions', name: 'GitHub Actions', displayName: 'GitHub<br/>Actions', role: 'CI/CD-Automationsplattform', desc: 'Führt nach Commit und PR automatisch Tests, Builds und Deployments aus.' },
      { id: 'xunit', name: 'xUnit', role: 'Testframework für C#/.NET', desc: 'Schreibt strukturierte Unit- und Integrationstests für Backend-Services.' },
      { id: 'vitest', name: 'Vitest', role: 'Test-Tool für Vite', desc: 'Führt schnelle Unit- und Komponententests auf Vite-Basis aus.' },
      { id: 'moq', name: 'Moq', role: 'Mocking-Bibliothek für .NET', desc: 'Isoliert Unit-Tests durch Simulieren von Abhängigkeiten.' },
      { id: 'postman', name: 'Postman', role: 'API-Test und Dokumentation', desc: 'Testet REST-/GraphQL-Endpunkte manuell und automatisiert in Sammlungen.' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud &\nDeployment',
    theme: 'cream',
    diamondCenterX: 230,
    summary: 'Infrastruktur, in der Anwendungen containerisiert, skaliert und global gehostet werden.',
    leftTools: [],
    rightTools: [
      { id: 'docker', name: 'Docker', role: 'Containerisierungsplattform', desc: 'Paketiert Anwendungen mit allen Abhängigkeiten und läuft überall identisch.' },
      { id: 'vercel', name: 'Vercel', role: 'Frontend- und Edge-Plattform', desc: 'Veröffentlicht Next.js und moderne Web-Apps ohne Konfiguration über globales CDN.' },
      { id: 'git', name: 'Git', role: 'Verteiltes Versionskontrollsystem', desc: 'Verwaltet die Codehistorie in Branches und Commits für Teamarbeit.' },
      { id: 'github', name: 'GitHub', role: 'Code-Hosting und Kollaboration', desc: 'Bündelt Repositories, Pull-Request-Flows und Automatisierungen.' },
      { id: 'azure', name: 'Azure', role: 'Microsoft-Cloud-Plattform', desc: 'Bietet Managed Databases, App-Hosting und CI/CD-Services.' },
      { id: 'visualstudio', name: 'Visual Studio', role: 'IDE für .NET-Entwicklung', desc: 'Liefert leistungsfähige Debugger, Designer und Testtools für C#.' },
      { id: 'vscode', name: 'VS Code', role: 'Leichtgewichtiger Code-Editor', desc: 'Erweiterbarer, schneller Editor für mehrsprachige Entwicklung und Debugging.' },
      { id: 'npm', name: 'npm', role: 'JavaScript-Paketmanager', desc: 'Installiert Abhängigkeiten, verwaltet Versionen und führt Projekt-Skripte aus.' },
      { id: 'antigravity', name: 'AntiGravity', role: 'KI-gestützte Entwicklungsumgebung', desc: 'Beschleunigt Coding und Prototyping mit agentenbasierten Workflows.' },
    ],
  },
  {
    id: 'observability',
    title: 'Observability & Evals',
    theme: 'mint',
    diamondCenterX: 182,
    summary: 'Überwacht Systemzustand, Fehler und Antwortqualität der KI-Modelle im Produktivbetrieb.',
    leftTools: [],
    rightTools: [
      { id: 'googleanalytics', name: 'Google Analytics', role: 'Web-Analytics und Messung', desc: 'Misst Besucherströme, Conversions und Nutzungsverhalten als Entscheidungsgrundlage.' },
    ],
  },
  {
    id: 'desktop',
    title: 'Desktop &\nCross-Plattform',
    theme: 'cream',
    diamondCenterX: 142,
    summary: 'UI-Ebene für Desktop- und plattformübergreifende Anwendungen: Windows-Desktop-UI und Flutter/Dart.',
    leftTools: [
      { id: 'wpf', name: 'WPF', role: '.NET-Desktop-UI-Framework', desc: 'Erstellt reiche Windows-Oberflächen mit XAML und Datenbindung.' },
      { id: 'winforms', name: 'WinForms', role: 'Klassische Windows-Desktop-UI', desc: 'Ermöglicht schnell entwickelte, eventbasierte Windows-Anwendungen.' },
    ],
    rightTools: [
      { id: 'xaml', name: 'XAML', role: 'Markup-Sprache für Oberflächen', desc: 'Definiert WPF-/WinUI-Oberflächen deklarativ inklusive Styles und Templates.' },
      { id: 'flutter', name: 'Flutter', role: 'Cross-Platform-UI-Toolkit', desc: 'Erzeugt native Oberflächen für iOS, Android, Web und Desktop aus einer Codebasis.' },
      { id: 'dart', name: 'Dart', role: 'Programmiersprache von Flutter', desc: 'AOT-kompilierte, typsichere Sprache als Basis von Flutter-Apps.' },
    ],
  },
]