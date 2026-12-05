import { describe, expect, it } from 'vitest'
import { fireEvent, render } from '@testing-library/react'
import { LogoMarquee } from './Hero.jsx'

describe('LogoMarquee', () => {
  it('tek satır ikon zinciri render eder', () => {
    const { container } = render(<LogoMarquee />)
    expect(container.querySelectorAll('.ticker-track')).toHaveLength(1)
    expect(container.querySelectorAll('.ticker-track.reverse')).toHaveLength(0)
  })

  it('hover edilen ikonun adı gösterilir ve zincir durur', () => {
    const { container } = render(<LogoMarquee />)
    const track = container.querySelector('.ticker-track')
    const tiles = track.querySelectorAll('.ticker-tile')

    fireEvent.mouseEnter(tiles[1])

    expect(container.querySelectorAll('.ticker-name')).toHaveLength(1)
    expect(container.querySelector('.ticker-name')).toHaveTextContent(
      tiles[1].querySelector('img').alt.replace(/ logo$/, '')
    )
    expect(track).toHaveClass('paused')
  })

  it('hover bitince isim gizlenir ve zincir tekrar akar', () => {
    const { container } = render(<LogoMarquee />)
    const track = container.querySelector('.ticker-track')
    const tile = track.querySelectorAll('.ticker-tile')[0]

    fireEvent.mouseEnter(tile)
    fireEvent.mouseLeave(tile)

    expect(container.querySelectorAll('.ticker-name')).toHaveLength(0)
    expect(track).not.toHaveClass('paused')
  })
})
