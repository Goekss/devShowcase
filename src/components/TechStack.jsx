import { LuFlaskConical, LuChartLine, LuBrain, LuAppWindow, LuLanguages, LuScanQrCode, LuContainer } from 'react-icons/lu'

const THE_SVG = 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons'
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

// Ana kaynak: thesvg.org · Yedek: devicon.dev (thesvg'de dosya yoksa otomatik devreye girer)
const ICON_SRC = {
  '.NET': `${THE_SVG}/microsoft-dotnet/default.svg`,
  'C#': `${THE_SVG}/csharp/default.svg`,
  '.NET Core': 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/dotnetcore/default.svg',
  EFCore: `${THE_SVG}/entityframeworkcore/line.svg`,
  Blazor: `${THE_SVG}/blazor/default.svg`,
  MSSQL: `${THE_SVG}/microsoft-sql-server/default.svg`,
  MySSQL: `${THE_SVG}/mysql/wordmark-light.svg`,
  Redis: `${THE_SVG}/redis/default.svg`,
  HTML5: `${THE_SVG}/html5/default.svg`,
  CSS: `${THE_SVG}/css3/default.svg`,
  'Tailwind CSS': `${THE_SVG}/tailwind-css/default.svg`,
  'Bootstrap 5': `${THE_SVG}/bootstrap/default.svg`,
  JS: `${THE_SVG}/javascript/default.svg`,
  TS: `${THE_SVG}/typescript/default.svg`,
  'Node.js': `${THE_SVG}/nodejs/default.svg`,
  'Express.js': `${THE_SVG}/express/default.svg`,
  'React.js': `${THE_SVG}/react/default.svg`,
  Angular: `${THE_SVG}/angular/default.svg`,
  'Three.js': `${THE_SVG}/threejs/default.svg`,
  Playwright: `${THE_SVG}/playwright/default.svg`,
  PWA: `${THE_SVG}/pwa/default.svg`,
  PostgreSQL: `${THE_SVG}/postgresql/default.svg`,
  Ollama: `${THE_SVG}/ollama/default.svg`,
  Qdrand: `${THE_SVG}/qdrant/default.svg`,
  OpenRouter: `${THE_SVG}/openrouter/default.svg`,
  Vite: `${THE_SVG}/vitejs/default.svg`,
  Postman: `${THE_SVG}/postman/default.svg`,
  GitHub: `${THE_SVG}/github/default.svg`,
  'GitHub Actions': `${THE_SVG}/github-actions/default.svg`,
  Docker: `${THE_SVG}/docker/default.svg`,
  Azure: `${THE_SVG}/azure-azure-a/default.svg`,
  Git: `${THE_SVG}/git/default.svg`,
  'Visual Studio': `${THE_SVG}/visual-studio/default.svg`,
  'VS Code': `${THE_SVG}/visual-studio-code/default.svg`,
  Copilot: `${THE_SVG}/github-copilot/default.svg`,
  DeepSeek: `${THE_SVG}/deepseek/default.svg`,
  Cursor: `${THE_SVG}/cursor/default.svg`,
  AntiGravity: `${THE_SVG}/google-antigravity/default.svg`,
  npm: `${THE_SVG}/npm/wordmark.svg`,
  router: `${THE_SVG}/react-router/default.svg`,
  Vercel: `${THE_SVG}/vercel/mono.svg`,
  Hugging: `${THE_SVG}/hugging-face/default.svg`,
  JWT: `${THE_SVG}/jwt/default.svg`,
  Swagger: `${THE_SVG}/swagger/default.svg`,
  Moq: `${THE_SVG}/moq/default.svg`,
  Vitest: `${THE_SVG}/vitest/default.svg`,
  Sass: `${THE_SVG}/sass/default.svg`,
  jQuery: `${DEVICON}/jquery/jquery-plain-wordmark.svg`,
  gRPC: `${THE_SVG}/grpc/default.svg`,
  SignalR: `${THE_SVG}/azure-signalr/default.svg`,
  XAML: 'https://raw.githubusercontent.com/vscode-icons/vscode-icons/master/icons/file_type_xaml.svg',
  WPF: `${DEVICON}/dot-net/dot-net-original.svg`,
  'Google Analytics': `${THE_SVG}/google-analytics/default.svg`,
  'Chart.js': `${DEVICON}/chartjs/chartjs-original-wordmark.svg`,
  Highcharts: `${THE_SVG}/highcharts/default.svg`,
}

const DEVICON_SRC = {
  

  
  Blazor: `${DEVICON}/blazor/blazor-original.svg`,
  MSSQL: `${DEVICON}/microsoftsqlserver/microsoftsqlserver-original.svg`,
  MySSQL: `${DEVICON}/mysql/mysql-original.svg`,
  Redis: `${DEVICON}/redis/redis-original.svg`,
  HTML5: `${DEVICON}/html5/html5-original.svg`,
  CSS: `${DEVICON}/css3/css3-original.svg`,
  'Tailwind CSS': `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
  'Bootstrap 5': `${DEVICON}/bootstrap/bootstrap-original.svg`,
  JS: `${DEVICON}/javascript/javascript-original.svg`,
  TS: `${DEVICON}/typescript/typescript-original.svg`,
  'Node.js': `${DEVICON}/nodejs/nodejs-original.svg`,
  'Express.js': `${DEVICON}/express/express-original.svg`,
  'React.js': `${DEVICON}/react/react-original.svg`,
  Angular: `${DEVICON}/angular/angular-original.svg`,
  'Three.js': `${DEVICON}/threejs/threejs-original.svg`,
  Playwright: `${DEVICON}/playwright/playwright-original.svg`,
  PostgreSQL: `${DEVICON}/postgresql/postgresql-original.svg`,
  Vite: `${DEVICON}/vitejs/vitejs-original.svg`,
  Postman: `${DEVICON}/postman/postman-original.svg`,
  GitHub: `${DEVICON}/github/github-original.svg`,
  'GitHub Actions': `${DEVICON}/githubactions/githubactions-original.svg`,
  Docker: `${DEVICON}/docker/docker-original.svg`,
  Azure: `${DEVICON}/azure/azure-original.svg`,
  Git: `${DEVICON}/git/git-original.svg`,
  'Visual Studio': `${DEVICON}/visualstudio/visualstudio-original.svg`,
  'VS Code': `${DEVICON}/vscode/vscode-original.svg`,
  npm: `${DEVICON}/npm/npm-original-wordmark.svg`,
  router: `${DEVICON}/reactrouter/reactrouter-original.svg`,
  Swagger: `${DEVICON}/swagger/swagger-original.svg`,
  Vitest: `${DEVICON}/vitest/vitest-original.svg`,
  Sass: `${DEVICON}/sass/sass-original.svg`,
  jQuery: `${DEVICON}/jquery/jquery-plain-wordmark.svg`,
  gRPC: `${DEVICON}/grpc/grpc-plain.svg`,
}

// CDN'de marka ikonu olmayan teknolojiler için react-icons (çizgi ikonlar)
const STROKE_ICONS = {
  xunit: LuFlaskConical,
  recharts: LuChartLine,
  semantickernel: LuBrain,
  winforms: LuAppWindow,
  windowsforms: LuAppWindow,
  transloco: LuLanguages,
  zxing: LuScanQrCode,
  testcontainers: LuContainer,
}

// Sıra önemli: özel eşleşmeler genel olanlardan önce gelir.
const RULES = [
  [/react ?router/i, 'router'],
  [/entity ?framework|ef ?core/i, 'EFCore'],
  [/\.?net ?core/i, '.NET Core'],
  [/asp\.?net|ado\.?net|dotnet|\.net\b/i, '.NET'],
  [/c#/i, 'C#'],
  [/blazor/i, 'Blazor'],
  [/xaml/i, 'XAML'],
  [/wpf/i, 'WPF'],
  [/google ?analytics|analytics/i, 'Google Analytics'],
  [/jwt/i, 'JWT'],
  [/signalr/i, 'SignalR'],
  [/grpc/i, 'gRPC'],
  [/swagger|openapi/i, 'Swagger'],
  [/vitest/i, 'Vitest'],
  [/^moq$/i, 'Moq'],
  [/react/i, 'React.js'],
  [/vite/i, 'Vite'],
  [/^typescript|^ts\b/i, 'TS'],
  [/^javascript|^js\b/i, 'JS'],
  [/html5/i, 'HTML5'],
  [/scss|sass/i, 'Sass'],
  [/angular/i, 'Angular'],
  [/three\.?js/i, 'Three.js'],
  [/playwright/i, 'Playwright'],
  [/pwa|service ?worker/i, 'PWA'],
  [/postgres/i, 'PostgreSQL'],
  [/css3|vanilla css|\bcss\b/i, 'CSS'],
  [/tailwind/i, 'Tailwind CSS'],
  [/bootstrap/i, 'Bootstrap 5'],
  [/jquery/i, 'jQuery'],
  [/chart ?\.?js/i, 'Chart.js'],
  [/highcharts/i, 'Highcharts'],
  [/node\.?js/i, 'Node.js'],
  [/express/i, 'Express.js'],
  [/sql ?server|mssql/i, 'MSSQL'],
  [/mysql|my ?sql/i, 'MySSQL'],
  [/redis/i, 'Redis'],
  [/ollama/i, 'Ollama'],
  [/qdrant/i, 'Qdrand'],
  [/docker/i, 'Docker'],
  [/github ?actions/i, 'GitHub Actions'],
  [/copilot/i, 'Copilot'],
  [/github/i, 'GitHub'],
  [/^git$/i, 'Git'],
  [/vercel/i, 'Vercel'],
  [/azure/i, 'Azure'],
  [/vs ?code/i, 'VS Code'],
  [/visual studio/i, 'Visual Studio'],
  [/openrouter/i, 'OpenRouter'],
  [/postman/i, 'Postman'],
  [/deepseek/i, 'DeepSeek'],
  [/cursor/i, 'Cursor'],
  [/antigravity/i, 'AntiGravity'],
  [/hugging/i, 'Hugging'],
  [/npm/i, 'npm'],
]

// Siyah (fill'siz) veya beyaz çizilen ikonlar: açık temada ters çevrilmeleri gerekir
const LIGHT_THEME_INVERT = new Set(['gRPC'])
const isMono = (name, src) => LIGHT_THEME_INVERT.has(name) || /\/mono\.svg$|wordmark-light\.svg$/.test(src)

const strokeIconFor = (token) => {
  const key = token.toLowerCase().replace(/[^a-z0-9]/g, '')
  return (
    STROKE_ICONS[key] ??
    Object.entries(STROKE_ICONS).find(([name]) => key.includes(name))?.[1] ??
    null
  )
}

const iconFor = (token) => {
  const rule = RULES.find(([pattern]) => pattern.test(token))
  if (!rule) return null
  return { name: rule[1], src: ICON_SRC[rule[1]], fallback: DEVICON_SRC[rule[1]] }
}

// tech metnini "ikon + metin" karışımı olarak gösterir; yazı tipi üst öğeden miras alınır.
export default function TechStack({ tech }) {
  if (!tech) return null
  const tokens = tech.split(',').map((t) => t.trim()).filter(Boolean)
  return (
    <span className="tech-stack">
      {tokens.map((token) => {
        const StrokeIcon = strokeIconFor(token)
        if (StrokeIcon) {
          return (
            <StrokeIcon
              key={token}
              className="tech-icon tech-icon--stroke"
              title={token}
              aria-label={token}
            />
          )
        }
        const icon = iconFor(token)
        if (!icon) {
          const isGrpc = /^grpc/i.test(token)
          return (
            <span key={token} className={`tech-text${isGrpc ? ' tech-text--grpc' : ''}`} title={token}>
              {token}
            </span>
          )
        }
        return (
          <img
            key={token}
            className={[
              'tech-icon',
              isMono(icon.name, icon.src) ? 'tech-icon--mono' : '',
              icon.name === 'gRPC' ? 'tech-icon--grpc' : '',
              icon.name === 'Chart.js' ? 'tech-icon--chart' : '',
            ].filter(Boolean).join(' ')}
            src={icon.src}
            alt={token}
            title={token}
            loading="lazy"
            onError={(event) => {
              const img = event.currentTarget
              if (icon.fallback && img.src !== icon.fallback) img.src = icon.fallback
            }}
          />
        )
      })}
    </span>
  )
}
