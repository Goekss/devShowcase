import { describe, expect, it } from 'vitest'
import { fireEvent, render } from '@testing-library/react'
import { LogoMarquee } from './Hero.jsx'

describe('LogoMarquee', () => {
  it('hover edilen ikonun adı sadece bir kez, o satırda gösterilir', () => {
    const { container } = render(<LogoMarquee />)
    const [topTrack, bottomTrack] = container.querySelectorAll('.ticker-track')
    const topTiles = topTrack.querySelectorAll('.ticker-tile')

    fireEvent.mouseEnter(topTiles[1])

    expect(container.querySelectorAll('.ticker-name')).toHaveLength(1)
    expect(container.querySelector('.ticker-name')).toHaveTextContent(
      topTiles[1].querySelector('img').alt.replace(/ logo$/, '')
    )
    expect(topTrack).toHaveClass('paused')
    expect(bottomTrack).not.toHaveClass('paused')
  })

  it('aynı logo alt satırda hover edilince üst satırdaki isim görünmez', () => {
    const { container } = render(<LogoMarquee />)
    const [topTrack, bottomTrack] = container.querySelectorAll('.ticker-track')
    const topTiles = topTrack.querySelectorAll('.ticker-tile')
    const bottomTiles = bottomTrack.querySelectorAll('.ticker-tile')

    fireEvent.mouseEnter(topTiles[0])
    fireEvent.mouseLeave(topTiles[0])
    fireEvent.mouseEnter(bottomTiles[0])

    expect(container.querySelectorAll('.ticker-name')).toHaveLength(1)
    expect(topTrack).not.toHaveClass('paused')
    expect(bottomTrack).toHaveClass('paused')
  })
})
