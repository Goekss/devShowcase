import { useEffect } from 'react'

// Einheitlicher Scroll-Slide-up: Elemente starten per CSS bei translateY(100px)
// und erhalten beim ersten Sichtbarwerden die Klasse `in`.
export default function useSlideUp(selector, deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll(selector)
    if (!els.length) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('in'))
      return undefined
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, deps)
}
