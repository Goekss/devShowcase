import { Fragment } from 'react'
import {
  LuBot,
  LuSquareKanban,
  LuMail,
  LuMessageSquare,
  LuBellRing,
  LuCalendarDays,
} from 'react-icons/lu'

const STEPS = [
  { key: 'kanban', label: 'Kanban', Icon: LuSquareKanban },
  { key: 'mail', label: 'E-Mail', Icon: LuMail },
  { key: 'sms', label: 'SMS', Icon: LuMessageSquare },
  { key: 'erinnerung', label: 'Erinnerung', Icon: LuBellRing },
  { key: 'termin', label: 'Termin', Icon: LuCalendarDays },
]

const STREAM_DOTS = [0, 1, 2]

export default function VikaAgentFlow() {
  return (
    <span
      className="vika-flow"
      role="img"
      aria-label={`ViKa-Agent sendet Signale an ${STEPS.map((step) => step.label).join(', ')}`}
    >
      {STREAM_DOTS.map((k) => (
        <span key={k} className="vika-dot" style={{ '--k': k }} aria-hidden="true" />
      ))}
      <span className="vika-hub">
        <LuBot aria-hidden="true" />
        ViKa
      </span>
      {STEPS.map(({ key, label, Icon }, i) => (
        <Fragment key={key}>
          <span className="vika-wire" aria-hidden="true" />
          <span className="vika-node" style={{ '--i': i }} title={label}>
            <Icon aria-hidden="true" />
          </span>
        </Fragment>
      ))}
    </span>
  )
}
