import { useEffect, useRef, useState } from 'react'
import {
  LuActivity,
  LuBell,
  LuBoxes,
  LuBrain,
  LuChartLine,
  LuCloud,
  LuCode,
  LuCpu,
  LuDatabase,
  LuFileText,
  LuFlaskConical,
  LuGlobe,
  LuLanguages,
  LuLayers,
  LuList,
  LuLock,
  LuMonitor,
  LuPlay,
  LuPlug,
  LuRocket,
  LuScanQrCode,
  LuServer,
  LuSettings,
  LuShield,
  LuTerminal,
} from 'react-icons/lu'
import { TOOL_LOGO } from '../techLayers.js'
import UmlDiagram from './UmlDiagram.jsx'

const EXTRA_ICONS = {
  swagger: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/swagger/default.svg',
}
const GLYPHS = {
  activity: LuActivity,
  bell: LuBell,
  boxes: LuBoxes,
  brain: LuBrain,
  chart: LuChartLine,
  cloud: LuCloud,
  code: LuCode,
  cpu: LuCpu,
  database: LuDatabase,
  file: LuFileText,
  flask: LuFlaskConical,
  globe: LuGlobe,
  languages: LuLanguages,
  layers: LuLayers,
  list: LuList,
  lock: LuLock,
  monitor: LuMonitor,
  play: LuPlay,
  plug: LuPlug,
  rocket: LuRocket,
  scan: LuScanQrCode,
  server: LuServer,
  settings: LuSettings,
  shield: LuShield,
  terminal: LuTerminal,
}

function DiagramIcon({ icon, glyph, className }) {
  if (icon) {
    const src = TOOL_LOGO[icon] ?? EXTRA_ICONS[icon]
    if (src) {
      return (
        <img
          className={className}
          src={src}
          alt=""
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden'
          }}
        />
      )
    }
  }
  const Glyph = glyph ? GLYPHS[glyph] : null
  if (!Glyph) return null
  return <Glyph className={`${className} ${className}--glyph`} aria-hidden="true" />
}

function ArchitectureMap({ architecture }) {
  const layers = architecture.layers ?? []
  return (
    <div className="sysmap" role="tabpanel" aria-label={architecture.label}>
      {layers.map((layer, index) => (
        <div key={layer.id}>
          <div className={`sysmap-layer sysmap-layer--${layer.tone ?? 'api'}`}>
            <div className="sysmap-layer-head">
              <span className="sysmap-layer-head-main">
                {(layer.icon || layer.glyph) && (
                  <span className="sysmap-layer-icon">
                    <DiagramIcon icon={layer.icon} glyph={layer.glyph} className="sysmap-icon" />
                  </span>
                )}
                <span className="sysmap-layer-num">{index + 1}</span>
                <span className="sysmap-layer-title">{layer.title}</span>
              </span>
              {layer.kind && <span className="sysmap-layer-kind">{layer.kind}</span>}
              {layer.sub && <span className="sysmap-layer-sub">{layer.sub}</span>}
            </div>
            <div className="sysmap-nodes">
              {layer.nodes?.map((node) => (
                <div
                  key={node.name}
                  className={`sysmap-node${node.highlight ? ' is-highlight' : ''}`}
                >
                  {(node.icons?.length > 0 || node.icon || node.glyph) && (
                    <span
                      className={`sysmap-node-icon${
                        node.icons?.length > 1 ? ' sysmap-node-icon--multi' : ''
                      }`}
                    >
                      {node.icons?.length > 0 ? (
                        node.icons.map((key) => (
                          <DiagramIcon key={key} icon={key} className="sysmap-icon" />
                        ))
                      ) : (
                        <DiagramIcon icon={node.icon} glyph={node.glyph} className="sysmap-icon" />
                      )}
                    </span>
                  )}
                  <span className="sysmap-node-text">
                    <span className="sysmap-node-name">{node.name}</span>
                    {node.meta && <span className="sysmap-node-meta">{node.meta}</span>}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {layer.linksToNext?.length > 0 ? (
            <div className="sysmap-link" aria-hidden="true">
              <div className="sysmap-link-labels">
                {layer.linksToNext.map((label) => (
                  <span key={label} className="sysmap-link-label">{label}</span>
                ))}
              </div>
            </div>
          ) : index < layers.length - 1 ? (
            <div className="sysmap-spacer" aria-hidden="true" />
          ) : null}
        </div>
      ))}
    </div>
  )
}

function FlowView({ flow }) {
  return (
    <div className="sysflow" role="tabpanel" aria-label={flow.label}>
      {flow.flows?.map((item) => (
        <div key={item.title} className="sysflow-block">
          <h4 className="sysflow-title">{item.title}</h4>
          <ol className="sysflow-steps">
            {item.steps.map((step, index) => (
              <li key={step.name} className="sysflow-step">
                <span className="sysflow-step-num" aria-hidden="true">{index + 1}</span>
                <div className="sysflow-step-body">
                  <span className="sysflow-step-name">{step.name}</span>
                  {step.meta && <span className="sysflow-step-meta">{step.meta}</span>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  )
}

export default function SystemDesign({ design }) {
  const [view, setView] = useState('architecture')
  const [pendingView, setPendingView] = useState(null)
  const [phase, setPhase] = useState('idle')
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  if (!design) return null

  const views = [
    { id: 'architecture', label: design.architecture?.label ?? 'Architektur' },
    { id: 'flow', label: design.flow?.label ?? 'Ablauf' },
    ...(design.uml ? [{ id: 'uml', label: design.uml.label ?? 'UML Diagram' }] : []),
  ]
  const activeView = pendingView ?? view

  const selectView = (nextId) => {
    if (nextId === view || pendingView) return
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setView(nextId)
      return
    }
    setPendingView(nextId)
    setPhase('leaving')
    timerRef.current = window.setTimeout(() => {
      setView(nextId)
      setPendingView(null)
      setPhase('entering')
    }, 280)
  }

  const panelClass = `syspanel${
    phase === 'leaving' ? ' syspanel--leave' : phase === 'entering' ? ' syspanel--enter' : ''
  }`

  return (
    <div className="sysdesign">
      <div className="sysdesign-switch" role="tablist" aria-label="Systemüberblick-Ansicht">
        {views.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={activeView === item.id}
            className={`sysdesign-tab${activeView === item.id ? ' is-active' : ''}`}
            onClick={() => selectView(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        key={view}
        className={panelClass}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget && phase === 'entering') setPhase('idle')
        }}
      >
        {view === 'architecture' && <ArchitectureMap architecture={design.architecture} />}
        {view === 'flow' && <FlowView flow={design.flow} />}
        {view === 'uml' && <UmlDiagram design={design} />}
      </div>
    </div>
  )
}
