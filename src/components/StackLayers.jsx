import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ICONS, LAYERS, SemanticKernelIcon, TOOL_LOGO, XUnitIcon } from '../techLayers.js'
import './StackLayers.css'

// Blok 1'de react-icons ile gosterilen iki arac
const TOOL_ICON_COMPONENT = {
  semantickernel: SemanticKernelIcon,
  xunit: XUnitIcon,
}

const CARD_W = 68
const SHORT_CONN_W = 11
const DIAMOND_CONN_W = 22
// 260px elmas genisligi eksi her kenardaki 2px negatif margin
const DIAMOND_HALF_W = 128
const BASE_WIDTH = 920
const ROW_H = 104
const ROW_GAP = 2
// Stage'in (olceksiz) dogal yuksekligi: olcek uygulaninca kapsayici yuksekligi buna gore hesaplanir.
const NATURAL_HEIGHT = LAYERS.length * ROW_H + (LAYERS.length - 1) * ROW_GAP
const TOTAL_TOOLS = LAYERS.reduce(
  (sum, layer) => sum + layer.leftTools.length + layer.rightTools.length,
  0,
)

const DIAMOND_COLORS = {
  cream: { top: '#f5eed6', left: '#e5dcbe', right: '#d6cca8' },
  mint: { top: '#d9f0e4', left: '#bfe0cf', right: '#a4ceb8' },
}

const TAG_BG = { cream: '#f7f1c6', mint: '#d6f3e4' }

const titleOf = (layer) => layer.title.replace('\n', ' ')

function DiamondSvg({ theme }) {
  const colors = DIAMOND_COLORS[theme] ?? DIAMOND_COLORS.cream
  return (
    <svg viewBox="0 0 260 105" aria-hidden="true">
      <defs>
        <filter id={`stack-diamond-shadow-${theme}`} x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#141b2d" floodOpacity="0.08" />
        </filter>
      </defs>
      <g filter={`url(#stack-diamond-shadow-${theme})`}>
        <polygon points="6,47 130,92 130,100 6,54" fill={colors.left} />
        <polygon points="130,92 254,47 254,54 130,100" fill={colors.right} />
        <polygon points="130,4 254,47 130,92 6,47" fill={colors.top} />
      </g>
    </svg>
  )
}

function ToolLogo({ tool }) {
  const Icon = TOOL_ICON_COMPONENT[tool.id]
  if (Icon) {
    return (
      <div className="tsl-tool-icon">
        <Icon aria-hidden="true" />
      </div>
    )
  }
  const logo = TOOL_LOGO[tool.id]
  if (logo) {
    return <img className="tsl-tool-img" src={logo} alt={tool.name} loading="lazy" />
  }
  return (
    <div
      className="tsl-tool-icon"
      dangerouslySetInnerHTML={{ __html: ICONS[tool.id] || '' }}
    />
  )
}

function ToolCard({ tool, layer, selected, dimmed, onSelect }) {
  const label = tool.displayName || tool.name
  const isMultiline = Boolean(tool.displayName && tool.displayName.includes('<br')) || tool.name.length > 11
  const className = ['tsl-tool-card', selected ? 'is-selected' : '', dimmed ? 'is-dimmed' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={className}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={`${tool.name} – ${titleOf(layer)}`}
      onClick={() => onSelect(tool, layer)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(tool, layer)
        }
      }}
    >
      <ToolLogo tool={tool} />
      <div
        className={`tsl-tool-name${isMultiline ? ' is-multiline' : ''}`}
        dangerouslySetInnerHTML={{ __html: label }}
      />
    </div>
  )
}

export default function StackLayers() {
  const [selectedToolId, setSelectedToolId] = useState(null)
  const [selectedLayerId, setSelectedLayerId] = useState(null)
  const [revealedCount, setRevealedCount] = useState(0)
  const [scale, setScale] = useState(1)
  const [viewportHeight, setViewportHeight] = useState(null)
  const [scaleReady, setScaleReady] = useState(false)

  const viewportRef = useRef(null)
  const stageRef = useRef(null)

  const selectedTool = useMemo(() => {
    if (!selectedToolId) return null
    for (const layer of LAYERS) {
      const tool = [...layer.leftTools, ...layer.rightTools].find((t) => t.id === selectedToolId)
      if (tool) return { tool, layer }
    }
    return null
  }, [selectedToolId])

  const selectedLayer = useMemo(
    () => (selectedLayerId ? LAYERS.find((l) => l.id === selectedLayerId) ?? null : null),
    [selectedLayerId],
  )

  const clearSelection = useCallback(() => {
    setSelectedToolId(null)
    setSelectedLayerId(null)
  }, [])

  const selectTool = useCallback((tool, layer) => {
    setSelectedToolId(tool.id)
    setSelectedLayerId(layer.id)
  }, [])

  const selectLayer = useCallback((layer) => {
    setSelectedToolId(null)
    setSelectedLayerId(layer.id)
  }, [])

  // Blok 1'deki slide-up'in Blok 2 karsiligi: katmanlar TEK TEK yukari
  // kayarak belirir. Gorunur alana giren satirlar kuyruga alinir; her biri
  // bir oncekinden ~130ms sonra acilir (ayni anda 2-3 satir acilmasin).
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined
    const rows = Array.from(stage.querySelectorAll('.tsl-row'))
    if (!rows.length) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      setRevealedCount(rows.length)
      return undefined
    }

    const order = new Map(rows.map((row, index) => [row, index]))
    const STEP_MS = 190
    const queue = []
    const revealed = new Set()
    let timer = null

    // `is-in` REACT state'inden gelir: dogrudan classList ile eklenirse,
    // secim degisiminde React className'i yeniden yazip sinifi siler ve
    // satirlar kaybolur.
    const drip = () => {
      timer = null
      if (!queue.length) return
      queue.sort((a, b) => order.get(a) - order.get(b))
      const row = queue.shift()
      const index = order.get(row)
      revealed.add(index)
      setRevealedCount((count) => Math.max(count, index + 1))
      timer = window.setTimeout(drip, STEP_MS)
    }

    const enqueue = (row) => {
      if (revealed.has(order.get(row)) || queue.includes(row)) return
      queue.push(row)
      if (timer === null) drip()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          observer.unobserve(entry.target)
          enqueue(entry.target)
        })
      },
      // Erken tetikle: satir ekrana girmeden once animasyon baslasin
      { rootMargin: '0px 0px 80px 0px' },
    )
    rows.forEach((row) => observer.observe(row))

    return () => {
      observer.disconnect()
      if (timer !== null) window.clearTimeout(timer)
    }
  }, [])

  // 10 katmanli merdiven mobilde tasmasin diye olceklenir.
  // useLayoutEffect: olcum ilk boyamadan ONCE yapilir, boylece sahne once
  // 920px boyanip sonra kuculmez (yumusak oturma).
  useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return undefined
    const last = { scale: null, height: null }
    const update = () => {
      // getBoundingClientRect: mobil tarayicilarda clientWidth'e gore daha guvenilir
      const available = viewport.getBoundingClientRect().width
      if (!available) return
      const next = Math.min(1, available / BASE_WIDTH)
      const nextHeight = Math.ceil(NATURAL_HEIGHT * next) + 2
      if (last.scale === next && last.height === nextHeight) return
      last.scale = next
      last.height = nextHeight
      setScale(next)
      setViewportHeight(nextHeight)
      // Yükseklik değişince Lenis'in kaydırma limiti tazelenmeli (html height:100%
      // olduğu için ResizeObserver tek başına fark etmiyor).
      window.requestAnimationFrame(() => window.dispatchEvent(new Event('resize')))
    }
    update()
    window.addEventListener('resize', update)
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null
    observer?.observe(viewport)
    const timer = window.setTimeout(update, 150)
    // Ilk olcum boyandiktan SONRA gecisi ac (boyut degisimleri yumusak kalsin).
    const readyId = window.requestAnimationFrame(() => setScaleReady(true))
    return () => {
      window.removeEventListener('resize', update)
      observer?.disconnect()
      window.clearTimeout(timer)
      window.cancelAnimationFrame(readyId)
    }
  }, [])

  useEffect(() => {
    if (!selectedLayerId) return undefined
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return
      clearSelection()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedLayerId, clearSelection])

  // Panel acikken bos bir yere (kart/elmas/panel disina) tiklamak secimi kapatir.
  useEffect(() => {
    if (!selectedToolId && !selectedLayerId) return undefined
    const onPointerDown = (e) => {
      if (typeof e.target.closest !== 'function') return
      if (e.target.closest('.tsl-inspector, .tsl-tool-card, .tsl-diamond')) return
      clearSelection()
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [selectedToolId, selectedLayerId, clearSelection])

  const inspector = selectedTool
    ? {
        tool: selectedTool.tool,
        tag: titleOf(selectedTool.layer),
        tagBg: TAG_BG[selectedTool.layer.theme] ?? TAG_BG.cream,
        title: selectedTool.tool.name,
        desc: selectedTool.tool.desc,
        role: `Ebenenrolle: ${selectedTool.tool.role}`,
      }
    : selectedLayer
      ? {
          tool: [...selectedLayer.leftTools, ...selectedLayer.rightTools][0],
          tag: 'Architekturebene',
          tagBg: TAG_BG[selectedLayer.theme] ?? TAG_BG.cream,
          title: titleOf(selectedLayer),
          desc: selectedLayer.summary,
          role: `Tools: ${[...selectedLayer.leftTools, ...selectedLayer.rightTools]
            .map((t) => t.name)
            .join(' • ')}`,
        }
      : null

  return (
    <div className="stack-poster">
      <div className="tsl-wrapper">
        <header className="tsl-header">
          <div className="tsl-kicker">
            {TOTAL_TOOLS} TOOLS &middot; {LAYERS.length} SCHICHTEN
          </div>
          <h2 className="tsl-title">
            Tech Stack, <span>Schichtweise</span>
          </h2>
          <p className="tsl-subtitle">
            Von dem, was Sie auf dem Bildschirm sehen, bis hin zu KI und Servern dahinter.
          </p>
        </header>

        <div className="tsl-viewport" ref={viewportRef} style={viewportHeight ? { height: viewportHeight } : undefined}>
          <div
            className={`tsl-stage${scaleReady ? ' is-ready' : ''}`}
            ref={stageRef}
            style={{ transform: `scale(${scale})` }}
          >
            {LAYERS.map((layer, layerIndex) => {
              const leftCount = layer.leftTools.length
              const leftSpan =
                leftCount > 0
                  ? leftCount * CARD_W + (leftCount - 1) * SHORT_CONN_W + DIAMOND_CONN_W
                  : 0
              const groupLeft = layer.diamondCenterX - DIAMOND_HALF_W - leftSpan

              const rowDimmed = selectedLayerId ? layer.id !== selectedLayerId : false

              return (
                <section
                  key={layer.id}
                  className={`tsl-row${layerIndex < revealedCount ? ' is-in' : ''}${
                    rowDimmed ? ' is-dimmed' : ''
                  }`}
                >
                  <div className="tsl-group" style={{ left: `${groupLeft}px` }}>
                    {layer.leftTools.map((tool, idx) => {
                      const isLast = idx === layer.leftTools.length - 1
                      return (
                        <Fragment key={tool.id}>
                          <ToolCard
                            tool={tool}
                            layer={layer}
                            selected={selectedToolId === tool.id}
                            dimmed={selectedLayerId ? layer.id !== selectedLayerId : false}
                            onSelect={selectTool}
                          />
                          <div
                            className={`tsl-connector ${
                              isLast ? 'tsl-diamond-link tsl-dot-right' : 'tsl-short'
                            }`}
                          >
                            {isLast && <span className="tsl-node-dot" />}
                          </div>
                        </Fragment>
                      )
                    })}

                    <div
                      className={`tsl-diamond${selectedLayerId === layer.id ? ' is-active' : ''}`}
                      role="button"
                      tabIndex={0}
                      aria-label={`${titleOf(layer)}-Ebene`}
                      onClick={() => selectLayer(layer)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          selectLayer(layer)
                        }
                      }}
                    >
                      <DiamondSvg theme={layer.theme} />
                      <div
                        className="tsl-diamond-label"
                        dangerouslySetInnerHTML={{ __html: layer.title.replace('\n', '<br/>') }}
                      />
                    </div>

                    {layer.rightTools.map((tool, idx) => {
                      const isFirst = idx === 0
                      return (
                        <Fragment key={tool.id}>
                          <div
                            className={`tsl-connector ${
                              isFirst ? 'tsl-diamond-link tsl-dot-left' : 'tsl-short'
                            }`}
                          >
                            {isFirst && <span className="tsl-node-dot" />}
                          </div>
                          <ToolCard
                            tool={tool}
                            layer={layer}
                            selected={selectedToolId === tool.id}
                            dimmed={selectedLayerId ? layer.id !== selectedLayerId : false}
                            onSelect={selectTool}
                          />
                        </Fragment>
                      )
                    })}
                  </div>
                </section>
              )
            })}
          </div>
        </div>
      </div>

      <aside
        className={`tsl-inspector${inspector ? ' is-visible' : ''}`}
        aria-live="polite"
        aria-hidden={inspector ? undefined : 'true'}
      >
        {inspector && (
          <>
            <div className="tsl-inspector-header">
              <div className="tsl-inspector-icon">
                {inspector.tool && <ToolLogo tool={inspector.tool} />}
              </div>
              <div className="tsl-inspector-meta">
                <span className="tsl-inspector-tag" style={{ background: inspector.tagBg }}>
                  {inspector.tag}
                </span>
                <h3 className="tsl-inspector-title">{inspector.title}</h3>
              </div>
              <button
                type="button"
                className="tsl-inspector-close"
                aria-label="Schließen"
                onClick={clearSelection}
              >
                &times;
              </button>
            </div>
            <p className="tsl-inspector-desc">{inspector.desc}</p>
            <div className="tsl-inspector-role">{inspector.role}</div>
          </>
        )}
      </aside>
    </div>
  )
}
