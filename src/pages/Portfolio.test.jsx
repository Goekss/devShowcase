import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Portfolio from './Portfolio.jsx'

const renderPage = () =>
  render(
    <MemoryRouter>
      <Portfolio />
    </MemoryRouter>
  )

describe('Portfolio', () => {
  it('kartlar geçerli DOM üretir: link içinde link yok', () => {
    const { container } = renderPage()
    expect(container.querySelectorAll('.project').length).toBeGreaterThan(0)
    expect(container.querySelectorAll('a a')).toHaveLength(0)
  })

  it('her kart tıklanabilir bir project-link katmanına sahip', () => {
    const { container } = renderPage()
    const cards = container.querySelectorAll('.project')

    cards.forEach((card) => {
      const overlay = card.querySelectorAll('a.project-link')
      expect(overlay).toHaveLength(1)
      expect(overlay[0].getAttribute('href')).toMatch(/^\/portfolio\/.+/)
    })
  })
})
