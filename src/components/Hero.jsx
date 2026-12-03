import { useState } from 'react'
import { Link } from 'react-router-dom'
import GuitarIcon from './GuitarIcon.jsx'
import { ArrowIcon } from './ArrowIcon.jsx'
import { NAV_ITEMS, NAV_LABELS, LOGOS, RESUME_URL } from '../data.js'



function HeroWord({ word, active, extra }) {
  const chars = word.split('').map((c) => (c === ' ' ? '\u00A0' : c))
  return (
    <span
      className={`hero-word${active ? ' active' : ''}`}
      aria-hidden={!active}
    >
      {chars.map((c, i) => (
        <span key={i} className="ch" style={{ animationDelay: `${0.12 + i * 0.03}s` }}>
          {c}
        </span>
      ))}
      {extra}
    </span>
  )
}

function CardTitle({ label }) {
  return (
    <span className="card-title">
      <span className="card-title-roll">
        <span className="card-title-line">{label}</span>
        <span className="card-title-line" aria-hidden="true">{label}</span>
      </span>
      <span className="card-arrow">
        <ArrowIcon />
      </span>
    </span>
  )
}

export default function Hero() {
  const [hovered, setHovered] = useState(null)

  return (
    <div className="hero">
      <div className="hero-title">
        <HeroWord word="Onur Gökhan Bicer" active={!hovered} />
        {NAV_ITEMS.map((label) => (
          <HeroWord key={label} word={NAV_LABELS[label] || label} active={hovered === label} />
        ))}
        <HeroWord
          word="Yokii"
          active={hovered === 'Hey'}
          extra={
            <span className="hero-guitar-wrap">
              <GuitarIcon className="hero-guitar" />
              <span className="hero-notes" aria-hidden="true">
                <span className="hero-note">♪</span>
                <span className="hero-note">♫</span>
                <span className="hero-note">♪</span>
              </span>
            </span>
          }
        />
      </div>

      <div className="grid">
        {NAV_ITEMS.map((label) => {
          if (label === 'Stack' || label === 'Resume') return null
          const cls =
            label === 'About'
              ? 'card card-About'
              : label === 'Portfolio'
                ? 'card card-portfolio'
                : 'card card-contact'
          return (
            <Link
              key={label}
              to={'/' + label.toLowerCase()}
              className={cls}
              onMouseEnter={() => setHovered(label)}
              onMouseLeave={() => setHovered(null)}
            >
              <span className="card-bg" />
              <CardTitle label={NAV_LABELS[label] || label} />
            </Link>
          )
        })}

        <div
          className="card card-avatar"
          onMouseEnter={() => setHovered('Hey')}
          onMouseLeave={() => setHovered(null)}
        >
          <span className="card-bg" />
          <img src="/images/portrait.jpg" alt="Porträt" />
        </div>

        <div className="stack-col">
          <Link
            to="/stack"
            className="card card-stack"
            onMouseEnter={() => setHovered('Stack')}
            onMouseLeave={() => setHovered(null)}
          >
            <span className="card-bg" />
            <LogoMarquee />
            <CardTitle label={NAV_LABELS.Stack} />
          </Link>
          <a
            className="card card-resume"
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={() => setHovered('Resume')}
            onMouseLeave={() => setHovered(null)}
          >
            <span className="card-bg" />
            <CardTitle label={NAV_LABELS.Resume} />
          </a>
        </div>
      </div>
    </div>
  )
}

export function LogoMarquee() {
  // Hangi satırdaki (top/bottom) hangi ikonun üzerinde olduğumuzu tutuyoruz:
  // aynı logo iki satırda da olduğu için sadece index yetmiyordu.
  const [hovered, setHovered] = useState(null)
  const track = [...LOGOS, ...LOGOS]
  const pausedTop = hovered?.row === 'top'
  const pausedBottom = hovered?.row === 'bottom'

  const renderTiles = (row) =>
    track.map((logo, i) => {
      const active = hovered?.row === row && hovered.index === i
      return (
        <span
          className={`ticker-tile${active ? ' active' : ''}`}
          key={`${row}-${i}`}
          onMouseEnter={() => setHovered({ row, index: i })}
          onMouseLeave={() => setHovered(null)}
        >
          <img
            src={logo.src}
            alt={`${logo.name} logo`}
            className={logo.tone ? `logo-tone-${logo.tone}` : undefined}
            loading="lazy"
          />
          {active && <span className="ticker-name">{logo.name}</span>}
        </span>
      )
    })

  return (
    <div className="ticker">

      {/* Üst sıra */}
      <div className={`ticker-track${pausedTop ? ' paused' : ''}`}>
        {renderTiles('top')}
      </div>

      {/* Alt sıra */}
      <div className={`ticker-track reverse${pausedBottom ? ' paused' : ''}`}>
        {renderTiles('bottom')}
      </div>

    </div>
  )
}
