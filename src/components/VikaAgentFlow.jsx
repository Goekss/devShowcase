import { Fragment, useLayoutEffect, useRef, useState } from 'react'
import {
  LuBot,
  LuSquareKanban,
  LuMail,
  LuMessageSquare,
  LuBellRing,
  LuCalendarDays,
} from 'react-icons/lu'

// Zwei Zinken: oben 2 Ziele, unten 3 Ziele.
const BRANCHES = [
  [
    { key: 'kanban', label: 'Kanban', Icon: LuSquareKanban },
    { key: 'mail', label: 'E-Mail', Icon: LuMail },
  ],
  [
    { key: 'sms', label: 'SMS', Icon: LuMessageSquare },
    { key: 'erinnerung', label: 'Erinnerung', Icon: LuBellRing },
    { key: 'termin', label: 'Termin', Icon: LuCalendarDays },
  ],
]

const STREAM_DOTS = [0, 1, 2]
const CYCLE = 3 // Sekunden, muss zur Animation der Signale passen

// Liest die Geometrie aus den CSS-Variablen, damit CSS und Signalpfade synchron bleiben.
function readGeometry(flow) {
  const cs = getComputedStyle(flow)
  const px = (name) => parseFloat(cs.getPropertyValue(name)) || 0
  const node = px('--vika-node')
  const wire = px('--vika-wire')
  const fork = px('--vika-fork')
  const forkH = px('--vika-fork-h')
  if (!node || !wire || !fork || !forkH) return null

  const midY = forkH / 2
  const rows = BRANCHES.map((_, b) => (b === 0 ? node / 2 : forkH - node / 2))
  const widths = BRANCHES.map((branch) => branch.length * node + (branch.length - 1) * wire)
  const cx1 = fork * 0.54
  const cx2 = fork * 0.46

  // Laenge der Gabelkurve (Bogenmass fuer die Taktung der Ping-Effekte)
  const curveLen = rows.map((rowY) => {
    const p = [
      { x: wire, y: midY },
      { x: wire + cx1, y: midY },
      { x: wire + cx2, y: rowY },
      { x: wire + fork, y: rowY },
    ]
    let len = 0
    let prev = p[0]
    for (let i = 1; i <= 40; i++) {
      const u = i / 40
      const v = 1 - u
      const x =
        v ** 3 * p[0].x + 3 * v * v * u * p[1].x + 3 * v * u * u * p[2].x + u ** 3 * p[3].x
      const y =
        v ** 3 * p[0].y + 3 * v * v * u * p[1].y + 3 * v * u * u * p[2].y + u ** 3 * p[3].y
      len += Math.hypot(x - prev.x, y - prev.y)
      prev = { x, y }
    }
    return len
  })

  return { node, wire, fork, forkH, midY, rows, widths, curveLen, cx1, cx2 }
}

export default function VikaAgentFlow() {
  const flowRef = useRef(null)
  const [geo, setGeo] = useState(null)

  useLayoutEffect(() => {
    const flow = flowRef.current
    if (!flow) return undefined

    const update = () => setGeo(readGeometry(flow))
    update()

    if (typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(update)
    ro.observe(flow)
    return () => ro.disconnect()
  }, [])

  const allLabels = BRANCHES.flat().map((step) => step.label)

  // Pfad je Zinke: Stamm -> Gabelkurve -> horizontale Kette bis zum letzten Icon
  const pathForBranch = (b) => {
    const { wire, fork, midY, rows, widths, cx1, cx2 } = geo
    const rowY = rows[b]
    const end = wire + fork + widths[b]
    return `path("M0 ${midY} H${wire} C ${wire + cx1} ${midY} ${wire + cx2} ${rowY} ${wire + fork} ${rowY} H${end}")`
  }

  // Ping erst, wenn das Signal den Knoten erreicht
  const pingDelay = (b, i) => {
    if (!geo) return 0.775 + i * 0.442
    const { node, wire, widths, curveLen } = geo
    const total = wire + curveLen[b] + widths[b]
    const travelled = wire + curveLen[b] + i * (node + wire) + node / 2
    return (travelled / total) * CYCLE
  }

  return (
    <span
      className="vika-flow"
      ref={flowRef}
      role="img"
      aria-label={`ViKa-Agent sendet Signale an ${allLabels.join(', ')}`}
    >
      <span className="vika-hub">
        <LuBot aria-hidden="true" />
        ViKa
      </span>
      <span className="vika-trail">
        <span className="vika-wire" aria-hidden="true" />

        {geo && (
          <svg
            className="vika-fork"
            viewBox={`0 0 ${geo.fork} ${geo.forkH}`}
            aria-hidden="true"
            focusable="false"
          >
            {geo.rows.map((rowY, b) => (
              <path
                key={b}
                d={`M0 ${geo.midY} C ${geo.cx1} ${geo.midY} ${geo.cx2} ${rowY} ${geo.fork} ${rowY}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
        )}

        {geo &&
          BRANCHES.flatMap((_, b) =>
            STREAM_DOTS.map((k) => (
              <span
                key={`${b}-${k}`}
                className="vika-dot"
                style={{ '--k': k, '--vika-dot-path': pathForBranch(b) }}
                aria-hidden="true"
              />
            )),
          )}

        <span className="vika-branches">
          {BRANCHES.map((branch, b) => (
            <span className="vika-branch" key={b}>
              {branch.map(({ key, label, Icon }, i) => (
                <Fragment key={key}>
                  {i > 0 && <span className="vika-wire" aria-hidden="true" />}
                  <span
                    className="vika-node"
                    style={{ animationDelay: `${pingDelay(b, i)}s` }}
                    title={label}
                  >
                    <Icon aria-hidden="true" />
                  </span>
                </Fragment>
              ))}
            </span>
          ))}
        </span>
      </span>
    </span>
  )
}
