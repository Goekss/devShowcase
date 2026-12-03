import { Fragment, useEffect, useRef, useState } from 'react'

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))

const isMobileViewport = () =>
  typeof window !== 'undefined' && window.matchMedia('(max-width: 699px)').matches

export default function ScrollLetterOpacity({ text, className = '', offset = 0 }) {
  const ref = useRef(null)
  // Mobile: gleicher Effekt, aber über eine Maske statt tausender <span>.
  // Messbar deutlich weniger Layout-/Paint-Arbeit auf dem Handy.
  const [simple] = useState(isMobileViewport)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const scrollProgress = () => {
      const rect = root.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const raw = clamp((vh - rect.top) / (rect.height + vh))
      // offset > 0 ise açılma daha geç başlar; 1'e ulaşma yine korunur
      return offset > 0 ? clamp((raw - offset) / (1 - offset)) : raw
    }

    // İlk yüklemede scroll beklenmeden 0 → mevcut konumdaki değere kadar
    // kendi kendine akar; kullanıcı scroll ederse animasyon biter.
    const AUTO_MS = 3000
    const IN = 0.3
    const easeInOut = (t) => {
      if (t < IN) {
        const u = t / IN
        return 0.5 * u * u
      }
      const u = (t - IN) / (1 - IN)
      return 0.5 + 0.5 * (1 - Math.pow(1 - u, 5))
    }
    let autoDone = false
    let startAt = performance.now()

    // --- Mobile: ein einziger Maskenwert -------------------------------------
    if (simple) {
      const paintMask = (p) => root.style.setProperty('--so-progress', clamp(p).toFixed(4))
      const updateMask = () => paintMask(scrollProgress())
      let maskRaf = 0
      const autoMaskTick = (now) => {
        const target = scrollProgress()
        const t = clamp((now - startAt) / AUTO_MS)
        paintMask(easeInOut(t) * target)
        if (t < 1) maskRaf = requestAnimationFrame(autoMaskTick)
        else updateMask()
      }
      autoMaskTick(startAt)
      const onScroll = () => {
        cancelAnimationFrame(maskRaf)
        updateMask()
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', updateMask)
      return () => {
        cancelAnimationFrame(maskRaf)
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', updateMask)
      }
    }

    // --- Desktop: Buchstabe für Buchstabe ------------------------------------
    const chars = Array.from(root.querySelectorAll('.so-ch'))
    const total = chars.length
    if (!total) return

    const spacing = total > 1 ? 1 / (total - 1) : 1
    const band = spacing * 3
    const last = new Float32Array(total).fill(-1)

    // Her karede binlerce span'e yazmak yerine yalnızca sınırı değişen
    // karakterleri güncelliyoruz (~birkaç tanesi).
    let prevFull = -1
    let prevZero = total

    const paint = (i, v) => {
      const ch = chars[i]
      if (!ch) return
      const s = v.toFixed(3)
      if (last[i] === s) return
      last[i] = s
      ch.style.opacity = s
    }

    let raf = 0
    let autoRaf = 0

    const apply = (progress) => {
      const full = Math.floor((progress - band) / spacing)
      const zero = Math.ceil(progress / spacing)

      const from = Math.max(0, Math.min(prevFull, full) - 1)
      const to = Math.min(total, Math.max(prevZero, zero) + 1)
      for (let i = from; i < to; i++) {
        paint(i, 0.2 + 0.8 * clamp((progress - i * spacing) / band))
      }

      prevFull = full
      prevZero = zero
    }

    const update = () => apply(scrollProgress())

    const autoTick = (now) => {
      const target = scrollProgress()
      const t = clamp((now - startAt) / AUTO_MS)
      apply(easeInOut(t) * target)
      if (t < 1 && !autoDone) {
        autoRaf = requestAnimationFrame(autoTick)
      } else {
        autoDone = true
        update()
      }
    }

    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }

    const onScroll = () => {
      if (!autoDone) {
        autoDone = true
        cancelAnimationFrame(autoRaf)
      }
      schedule()
    }

    startAt = performance.now()
    autoRaf = requestAnimationFrame(autoTick)
    const settle = setTimeout(update, 650)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(autoRaf)
      clearTimeout(settle)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', schedule)
    }
  }, [text, offset, simple])

  if (simple) {
    return (
      <p className={`${className} so-reveal`} ref={ref}>
        {text}
      </p>
    )
  }

  const lines = text.split('\n')

  return (
    <p className={className} ref={ref}>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line
            .trim()
            .split('')
            .map((c, ci) => (
              <span key={ci} className="so-ch">
                {c === ' ' ? '\u00A0' : c}
              </span>
            ))}
        </Fragment>
      ))}
    </p>
  )
}
