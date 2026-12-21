import { describe, expect, it } from 'vitest'
import { render, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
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

  it('vista-corex zeigt Systemüberblick als Akkordeon und wechselt zu Ablauf und UML', async () => {
    const user = userEvent.setup()
    const { container } = renderDetail('vista-corex')

    const toggle = container.querySelector('.sys-accordion-toggle')
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    await user.click(toggle)
    expect(toggle.getAttribute('aria-expanded')).toBe('true')

    expect(container.querySelectorAll('.sysmap-layer')).toHaveLength(6)
    expect(container.querySelectorAll('.sysdesign-tab')).toHaveLength(3)
    await user.click(container.querySelectorAll('.sysdesign-tab')[1])
    await waitFor(() => expect(container.querySelectorAll('.sysflow-block')).toHaveLength(2))
    await user.click(container.querySelectorAll('.sysdesign-tab')[2])
    await waitFor(() => expect(container.querySelectorAll('.uml-canvas')).toHaveLength(2))
  })

  it.each([
    ['plc-optiflow', 4, 2, 4],
    ['goai-chatlab', 4, 2, 4],
    ['Lager Kompass', 6, 3, 5],
    ['crm-anwendung', 4, 2, 4],
    ['klinik-raum-stuttgart', 4, 3, 4],
  ])(
    '%s zeigt Architektur, Ablauf und UML-Diagramme',
    async (slug, layerCount, flowCount, lifelineCount) => {
      const user = userEvent.setup()
      const { container } = renderDetail(slug)

      const toggle = container.querySelector('.sys-accordion-toggle')
      expect(toggle).not.toBeNull()
      await user.click(toggle)

      expect(container.querySelectorAll('.sysmap-layer')).toHaveLength(layerCount)
      expect(container.querySelectorAll('.sysdesign-tab')).toHaveLength(3)

      await user.click(container.querySelectorAll('.sysdesign-tab')[1])
      await waitFor(() =>
        expect(container.querySelectorAll('.sysflow-block')).toHaveLength(flowCount)
      )

      await user.click(container.querySelectorAll('.sysdesign-tab')[2])
      await waitFor(() => expect(container.querySelectorAll('.uml-canvas')).toHaveLength(2))
      expect(container.querySelectorAll('.uml-package')).toHaveLength(layerCount)
      expect(container.querySelectorAll('.uml-lifeline')).toHaveLength(lifelineCount)
    }
  )

  it('Projekte ohne Systemüberblick-Eintrag zeigen die Sektion nicht', () => {
    const { container } = renderDetail('portfolio-website')

    expect(container.querySelector('.sysdesign')).toBeNull()
  })
})
