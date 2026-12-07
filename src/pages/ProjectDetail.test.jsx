import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import ProjectDetail from './ProjectDetail.jsx'

const renderDetail = (slug) =>
  render(
    <MemoryRouter initialEntries={[`/portfolio/${slug}`]}>
      <Routes>
        <Route path="/portfolio/:slug" element={<ProjectDetail />} />
      </Routes>
    </MemoryRouter>
  )

describe('ProjectDetail', () => {
  it('tech alanında Live-Demo butonunu labLink ile gösterir', () => {
    const { container } = renderDetail('vista-corex')
    const demo = container.querySelector('.detail-fact-tech .detail-demo')

    expect(demo).not.toBeNull()
    expect(demo.getAttribute('href')).toBe('https://goekss.github.io/CoreX-Demo/')
    expect(demo.textContent).toContain('Live – Demo')
    expect(demo.getAttribute('target')).toBe('_blank')
    expect(demo.getAttribute('rel')).toBe('noreferrer')
  })

  it('labLink olmayan projede buton gösterilmez', () => {
    const { container } = renderDetail('portfolio-website')

    expect(container.querySelector('.detail-demo')).toBeNull()
  })
})
