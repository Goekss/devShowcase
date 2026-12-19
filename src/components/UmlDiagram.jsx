function ComponentNode({ x, y, w, h, name, meta, stereotype = 'component', accent }) {
  return (
    <g className={`uml-node${accent ? ' uml-node--accent' : ''}`}>
      <rect className="uml-box" x={x} y={y} width={w} height={h} rx="10" />
      <g className="uml-icon" transform={`translate(${x + 18} ${y + 15})`}>
        <rect x="0" y="0" width="16" height="14" rx="2" />
        <rect x="-5" y="3" width="8" height="3.5" />
        <rect x="-5" y="8" width="8" height="3.5" />
      </g>
      <text className="uml-stereotype" x={x + 40} y={y + 19}>&laquo;{stereotype}&raquo;</text>
      <text className="uml-name" x={x + 40} y={y + 38}>{name}</text>
      {meta && <text className="uml-meta" x={x + 16} y={y + h - 13}>{meta}</text>}
    </g>
  )
}

function DatabaseNode({ x, y, w, h, name, meta }) {
  return (
    <g className="uml-node">
      <rect className="uml-box" x={x} y={y} width={w} height={h} rx="10" />
      <g className="uml-icon uml-icon--db" transform={`translate(${x + 14} ${y + 15})`}>
        <ellipse cx="10" cy="4" rx="10" ry="4" />
        <path d="M 0 4 V 16 A 10 4 0 0 0 20 16 V 4" />
        <path d="M 0 10 A 10 4 0 0 0 20 10" />
      </g>
      <text className="uml-stereotype" x={x + 40} y={y + 19}>&laquo;database&raquo;</text>
      <text className="uml-name" x={x + 40} y={y + 38}>{name}</text>
      {meta && <text className="uml-meta" x={x + 14} y={y + h - 13}>{meta}</text>}
    </g>
  )
}

function Edge({ d, label, labelX, labelY, anchor = 'middle' }) {
  return (
    <>
      <path className="uml-edge" d={d} markerEnd="url(#uml-arrow-comp)" />
      {label && (
        <text className="uml-edge-label" x={labelX} y={labelY} textAnchor={anchor}>
          {label}
        </text>
      )}
    </>
  )
}

function ComponentDiagram() {
  return (
    <svg
      className="uml-canvas"
      viewBox="0 0 1160 1220"
      role="img"
      aria-label="UML-Komponentendiagramm: Frontend, Backend, DB, CI/CD und Cloud Deployment"
    >
      <defs>
        <marker
          id="uml-arrow-comp"
          viewBox="0 0 12 10"
          refX="11"
          refY="5"
          markerWidth="12"
          markerHeight="10"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <path className="uml-arrow-head" d="M 1 1 L 11 5 L 1 9" />
        </marker>
      </defs>

      {/* Browser */}
      <rect className="uml-package" x="40" y="16" width="1080" height="142" rx="18" />
      <text className="uml-package-label" x="62" y="42">&laquo;device&raquo; Frontend · Vista.CoreX</text>
      <ComponentNode
        x={330}
        y={56}
        w={500}
        h={84}
        name="React 19 SPA"
        meta="Feature-Module · Auth Flow · SignalR Client · Mock-Demo"
      />

      {/* Backend */}
      <rect className="uml-package" x="40" y="220" width="1080" height="390" rx="18" />
      <text className="uml-package-label" x="62" y="246">&laquo;node&raquo; Backend · Vista.Core · .NET 9</text>

      <ComponentNode x={80} y={245} w={240} h={70} name="REST Controllers" meta="Kunde · Ticket · Projekt · Auth" />
      <ComponentNode x={390} y={245} w={250} h={70} name="SignalR Hubs" meta="ChatHub · BenachrichtigungHub" />
      <ComponentNode x={740} y={245} w={270} h={70} name="ViKa AI Engine" meta="Semantic Kernel 1.x · Human-in-the-Loop" />

      <ComponentNode x={80} y={370} w={240} h={70} name="Auth Service" meta="JWT · 2FA · Refresh Rotation" />
      <ComponentNode x={390} y={370} w={250} h={70} name="Domain Services" meta="Kunde · Ticket · Projekt" />
      <ComponentNode x={740} y={370} w={270} h={70} name="Live SQL Plugins" meta="KundePlugin · TicketPlugin · ProjektPlugin" />

      <ComponentNode x={390} y={505} w={300} h={70} name="AppDbContext" meta="Global HasQueryFilter → MandantId" accent />

      {/* Data */}
      <rect className="uml-package" x="40" y="640" width="1080" height="212" rx="18" />
      <text className="uml-package-label" x="62" y="666">&laquo;data&raquo; DB · Persistenz · Cache · Vektor · LLM</text>
      <DatabaseNode x={80} y={682} w={230} h={70} name="SQL Server 2022" meta="Mandantendaten" />
      <DatabaseNode x={340} y={682} w={190} h={70} name="Redis 7" meta="2FA & Session" />
      <DatabaseNode x={570} y={682} w={210} h={70} name="Qdrant Vector DB" meta="RAG-Wissensbasis" />
      <ComponentNode x={820} y={682} w={210} h={70} name="Ollama LLM" meta="llama3.2:3b · Embeddings" />

      {/* Abhängigkeiten */}
      <Edge d="M 450 140 C 450 195 200 195 200 241" label="«use» REST / HTTPS · JWT" labelX={315} labelY={184} />
      <Edge d="M 710 140 C 710 195 515 195 515 241" label="«use» WebSocket (SignalR)" labelX={612} labelY={184} />

      <Edge d="M 200 315 V 368" label="«use»" labelX={208} labelY={344} anchor="start" />
      <Edge d="M 280 315 V 342 H 450 V 368" label="«use»" labelX={365} labelY={334} />
      <Edge d="M 515 315 V 368" label="«use»" labelX={523} labelY={344} anchor="start" />
      <Edge d="M 875 315 V 368" label="«use»" labelX={883} labelY={344} anchor="start" />

      <Edge d="M 200 440 V 472 H 450 V 503" label="«use» EF Core" labelX={325} labelY={466} />
      <Edge d="M 515 440 V 503" label="«use»" labelX={523} labelY={475} anchor="start" />
      <Edge d="M 740 405 H 712 V 540 H 692" />
      <Edge d="M 470 575 V 614 H 195 V 680" label="EF Core" labelX={355} labelY={607} />
      <Edge d="M 80 410 H 60 V 628 H 420 V 680" />
      <Edge d="M 740 280 H 718 V 650 H 675 V 680" label="«use» RAG" labelX={710} labelY={460} anchor="end" />
      <Edge d="M 1010 280 H 1038 V 664 H 925 V 680" label="«use» LLM" labelX={1030} labelY={460} anchor="end" />

      {/* CI/CD */}
      <rect className="uml-package" x="40" y="880" width="1080" height="130" rx="18" />
      <text className="uml-package-label" x="62" y="906">&laquo;pipeline&raquo; CI/CD · GitHub Actions</text>
      <ComponentNode x={80} y={922} w={200} h={70} name="GitHub Actions" meta="Trigger: Push auf main" />
      <ComponentNode x={300} y={922} w={220} h={70} name="build-and-test" meta="dotnet restore · build · test" />
      <ComponentNode x={540} y={922} w={250} h={70} name="build-and-push" meta="Image → ghcr.io/goekss/vista-core" />
      <ComponentNode x={810} y={922} w={270} h={70} name="deploy" meta="compose per SCP/SSH · AZURE_VM" />
      <Edge d="M 280 957 H 300" />
      <Edge d="M 520 957 H 540" />
      <Edge d="M 790 957 H 810" />

      {/* Cloud Deployment */}
      <rect className="uml-package" x="40" y="1040" width="1080" height="150" rx="18" />
      <text className="uml-package-label" x="62" y="1066">&laquo;deploy&raquo; Cloud Deployment · Azure VM &amp; GitHub Pages</text>
      <ComponentNode x={80} y={1084} w={230} h={70} name="GHCR" meta="ghcr.io/goekss/vista-core" />
      <ComponentNode
        x={380}
        y={1084}
        w={320}
        h={70}
        name="Azure Ubuntu VM"
        meta="docker compose up -d · Vista.Core API"
        stereotype="node"
      />
      <ComponentNode
        x={730}
        y={1084}
        w={290}
        h={70}
        name="GitHub Pages"
        meta="Vista.CoreX Live-Demo (CoreX-Demo)"
        stereotype="node"
      />
      <Edge d="M 310 1119 H 380" label="Image Pull" labelX={345} labelY={1111} />
      <Edge d="M 945 992 V 1020 H 540 V 1084" label="SSH · compose" labelX={548} labelY={1074} anchor="start" />
    </svg>
  )
}

const LIFELINES = [
  { id: 'spa', x: 140, title: 'Vista.CoreX SPA', sub: 'React 19 · Browser' },
  { id: 'api', x: 460, title: 'Auth API', sub: 'Vista.Core · .NET 9' },
  { id: 'redis', x: 730, title: 'Redis 7', sub: '2FA & Session' },
  { id: 'mail', x: 970, title: 'E-Mail', sub: 'MailKit' },
]

const MESSAGES = [
  { y: 118, from: 144, to: 456, label: 'POST /api/auth/login' },
  { y: 160, from: 464, to: 726, label: '2FA-Code speichern (TTL 5 min)' },
  { y: 205, from: 464, to: 966, label: 'Code senden (MailKit)' },
  { y: 252, from: 966, to: 144, label: '6-stelliger Code per E-Mail', kind: 'return' },
  { y: 305, from: 144, to: 456, label: 'POST /api/auth/verify { code }' },
  { y: 350, from: 464, to: 726, label: 'Code prüfen & löschen' },
  { y: 400, from: 456, to: 144, label: 'Access Token (RAM) + Refresh Cookie (HttpOnly)', kind: 'return' },
  { y: 452, from: 144, to: 456, label: 'Authorization: Bearer <token>' },
  { y: 505, from: 456, to: 144, label: '401 → POST /api/auth/refresh', kind: 'return' },
]

function SequenceDiagram() {
  return (
    <svg
      className="uml-canvas"
      viewBox="0 0 1160 580"
      role="img"
      aria-label="UML-Sequenzdiagramm des Auth Flows mit 2FA"
    >
      <defs>
        <marker
          id="uml-arrow-seq"
          viewBox="0 0 12 10"
          refX="11"
          refY="5"
          markerWidth="12"
          markerHeight="10"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <path className="uml-arrow-head" d="M 1 1 L 11 5 L 1 9" />
        </marker>
        <marker
          id="uml-arrow-seq-filled"
          viewBox="0 0 12 10"
          refX="11"
          refY="5"
          markerWidth="11"
          markerHeight="9"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <path className="uml-arrow-head-filled" d="M 0 0 L 12 5 L 0 10 Z" />
        </marker>
      </defs>

      {LIFELINES.map((line) => (
        <g key={line.id}>
          <line className="uml-lifeline" x1={line.x} y1={64} x2={line.x} y2={560} />
          <rect className="uml-box" x={line.x - 95} y={16} width="190" height="48" rx="10" />
          <text className="uml-lifeline-title" x={line.x} y={38} textAnchor="middle">{line.title}</text>
          <text className="uml-lifeline-sub" x={line.x} y={54} textAnchor="middle">{line.sub}</text>
        </g>
      ))}

      {/* Aktivierungsbalken */}
      <rect className="uml-activation" x={136} y={102} width={8} height={430} />
      <rect className="uml-activation" x={456} y={96} width={8} height={442} />
      <rect className="uml-activation" x={726} y={148} width={8} height={40} />
      <rect className="uml-activation" x={726} y={338} width={8} height={36} />
      <rect className="uml-activation" x={966} y={192} width={8} height={36} />

      {MESSAGES.map((msg) => (
        <g key={`${msg.y}-${msg.label}`}>
          <line
            className={`uml-msg${msg.kind === 'return' ? ' uml-msg--return' : ''}`}
            x1={msg.from}
            y1={msg.y}
            x2={msg.to}
            y2={msg.y}
            markerEnd={msg.kind === 'return' ? 'url(#uml-arrow-seq)' : 'url(#uml-arrow-seq-filled)'}
          />
          <text
            className="uml-msg-label"
            x={(msg.from + msg.to) / 2}
            y={msg.y - 7}
            textAnchor="middle"
          >
            {msg.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

export default function UmlDiagram({ design }) {
  const uml = design?.uml
  if (!uml) return null
  const custom = uml.custom === 'vista-core'
  const sequenceTitle = uml.sequenceTitle ?? 'UML-Sequenzdiagramm'
  const sequenceSubtitle = uml.sequenceSubtitle ?? 'Nachrichtenfolge der wichtigsten Aktivität'
  return (
    <div className="umldiagram" role="tabpanel" aria-label={uml.label ?? 'UML Diagram'}>
      <div className="umldiagram-block">
        <h4 className="umldiagram-title">UML-Komponentendiagramm</h4>
        <p className="umldiagram-sub">
          Struktur &amp; Abhängigkeiten (gestrichelte Pfeile = «use»-Beziehung)
        </p>
        <div className="uml-scroll">
          {custom ? (
            <ComponentDiagram />
          ) : (
            <GenericComponentDiagram architecture={design.architecture} />
          )}
        </div>
      </div>
      {(custom || uml.sequence) && (
        <div className="umldiagram-block">
          <h4 className="umldiagram-title">{sequenceTitle}</h4>
          <p className="umldiagram-sub">{sequenceSubtitle}</p>
          <div className="uml-scroll">
            {custom ? (
              <SequenceDiagram />
            ) : (
              <GenericSequenceDiagram sequence={uml.sequence} title={sequenceTitle} />
            )}
          </div>
        </div>
      )}
    </div>
  )
}

const GEN = {
  viewW: 1160,
  padX: 40,
  packW: 1080,
  boxW: 246,
  boxH: 62,
  colGap: 16,
  rowGap: 12,
  cols: 4,
  padInner: 24,
  headH: 44,
  bottomPad: 18,
  linkGap: 58,
  plainGap: 26,
}

function GenericBox({ x, y, w, h, name, meta }) {
  const shortMeta = meta && meta.length > 42 ? `${meta.slice(0, 40)}…` : meta
  return (
    <g className="uml-node">
      <rect className="uml-box" x={x} y={y} width={w} height={h} rx="10" />
      <g className="uml-icon" transform={`translate(${x + 16} ${y + 12})`}>
        <rect x="0" y="0" width="14" height="12" rx="2" />
        <rect x="-4" y="3" width="7" height="3" />
        <rect x="-4" y="8" width="7" height="3" />
      </g>
      <text className="uml-stereotype" x={x + 36} y={y + 17}>&laquo;component&raquo;</text>
      <text className="uml-name" x={x + 36} y={y + 32}>{name}</text>
      {shortMeta && <text className="uml-meta" x={x + 14} y={y + h - 11}>{shortMeta}</text>}
    </g>
  )
}

function layoutLayers(layers) {
  const result = []
  let cursor = 16
  layers.forEach((layer, index) => {
    const nodes = layer.nodes ?? []
    const rows = []
    for (let i = 0; i < nodes.length; i += GEN.cols) {
      rows.push(nodes.slice(i, i + GEN.cols))
    }
    const innerH = rows.length * GEN.boxH + Math.max(0, rows.length - 1) * GEN.rowGap
    const packH = GEN.headH + innerH + GEN.bottomPad
    const placed = []
    rows.forEach((row, rowIndex) => {
      const rowW = row.length * GEN.boxW + Math.max(0, row.length - 1) * GEN.colGap
      const startX = GEN.padX + (GEN.packW - rowW) / 2
      row.forEach((node, colIndex) => {
        placed.push({
          node,
          x: startX + colIndex * (GEN.boxW + GEN.colGap),
          y: cursor + GEN.headH + rowIndex * (GEN.boxH + GEN.rowGap),
        })
      })
    })
    const hasLink = layer.linksToNext?.length > 0
    const nextGap = index < layers.length - 1 ? (hasLink ? GEN.linkGap : GEN.plainGap) : 0
    result.push({ layer, y: cursor, h: packH, placed, hasLink, nextGap })
    cursor += packH + nextGap
  })
  return { packages: result, height: cursor + 16 }
}

function GenericComponentDiagram({ architecture }) {
  const layers = architecture?.layers ?? []
  const { packages, height } = layoutLayers(layers)
  return (
    <svg
      className="uml-canvas"
      viewBox={`0 0 ${GEN.viewW} ${height}`}
      role="img"
      aria-label="UML-Komponentendiagramm der Architekturschichten"
    >
      <defs>
        <marker
          id="uml-gen-comp"
          viewBox="0 0 12 10"
          refX="11"
          refY="5"
          markerWidth="12"
          markerHeight="10"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <path className="uml-arrow-head" d="M 1 1 L 11 5 L 1 9" />
        </marker>
      </defs>

      {packages.map(({ layer, y, h, placed }) => {
        const label = `«${layer.kind ?? 'layer'}» ${layer.title}${layer.sub ? ` · ${layer.sub}` : ''}`
        return (
          <g key={layer.id}>
            <rect className="uml-package" x={GEN.padX} y={y} width={GEN.packW} height={h} rx="18" />
            <text className="uml-package-label" x={GEN.padX + 22} y={y + 28}>
              {label.length > 96 ? `${label.slice(0, 94)}…` : label}
            </text>
            {placed.map(({ node, x, y: nodeY }) => (
              <GenericBox
                key={node.name}
                x={x}
                y={nodeY}
                w={GEN.boxW}
                h={GEN.boxH}
                name={node.name}
                meta={node.meta}
              />
            ))}
          </g>
        )
      })}

      {packages.map(({ layer, y, h, hasLink, nextGap }) => {
        if (!hasLink || nextGap === 0) return null
        const from = y + h
        const to = from + nextGap - 6
        return (
          <g key={`link-${layer.id}`}>
            <path className="uml-edge" d={`M 580 ${from} V ${to}`} markerEnd="url(#uml-gen-comp)" />
            <text className="uml-edge-label" x={594} y={(from + to) / 2 + 4} textAnchor="start">
              {layer.linksToNext.join(' · ')}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function GenericSequenceDiagram({ sequence, title }) {
  const lifelines = sequence?.lifelines ?? []
  const messages = sequence?.messages ?? []
  if (lifelines.length === 0) return null
  const laneW = GEN.packW / lifelines.length
  const boxW = Math.min(196, laneW - 12)
  const centers = lifelines.map((_, index) => GEN.padX + laneW * (index + 0.5))
  const firstY = 114
  const stepY = 46
  const lastMsgY = firstY + Math.max(0, messages.length - 1) * stepY
  const height = lastMsgY + 48
  const xOf = (id) => {
    const index = lifelines.findIndex((line) => line.id === id)
    return centers[index >= 0 ? index : 0]
  }

  return (
    <svg
      className="uml-canvas"
      viewBox={`0 0 1160 ${height}`}
      role="img"
      aria-label={`UML-Sequenzdiagramm: ${title}`}
    >
      <defs>
        <marker
          id="uml-gen-seq"
          viewBox="0 0 12 10"
          refX="11"
          refY="5"
          markerWidth="12"
          markerHeight="10"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <path className="uml-arrow-head" d="M 1 1 L 11 5 L 1 9" />
        </marker>
        <marker
          id="uml-gen-seq-filled"
          viewBox="0 0 12 10"
          refX="11"
          refY="5"
          markerWidth="11"
          markerHeight="9"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <path className="uml-arrow-head-filled" d="M 0 0 L 12 5 L 0 10 Z" />
        </marker>
      </defs>

      {lifelines.map((line, index) => (
        <g key={line.id}>
          <line
            className="uml-lifeline"
            x1={centers[index]}
            y1={64}
            x2={centers[index]}
            y2={lastMsgY + 24}
          />
          <rect
            className="uml-box"
            x={centers[index] - boxW / 2}
            y={16}
            width={boxW}
            height="48"
            rx="10"
          />
          <text className="uml-lifeline-title" x={centers[index]} y={38} textAnchor="middle">
            {line.title}
          </text>
          <text className="uml-lifeline-sub" x={centers[index]} y={54} textAnchor="middle">
            {line.sub}
          </text>
        </g>
      ))}

      {messages.map((msg, index) => {
        const y = firstY + index * stepY
        const from = xOf(msg.from)
        const to = xOf(msg.to)
        return (
          <g key={`${index}-${msg.label}`}>
            <line
              className={`uml-msg${msg.kind === 'return' ? ' uml-msg--return' : ''}`}
              x1={from}
              y1={y}
              x2={to}
              y2={y}
              markerEnd={
                msg.kind === 'return' ? 'url(#uml-gen-seq)' : 'url(#uml-gen-seq-filled)'
              }
            />
            <text className="uml-msg-label" x={(from + to) / 2} y={y - 7} textAnchor="middle">
              {msg.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
