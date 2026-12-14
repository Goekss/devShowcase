import { render } from '@testing-library/react'
import TechStack from './TechStack.jsx'

describe('TechStack icon mapping', () => {
  it('renders icons (not plain text) for brandless tools', () => {
    const tech =
      'xUnit, Testcontainers, ZXing (Open-Source-Barcode-/QR-Scanner im Browser), Transloco, Angular 22, PostgreSQL'
    const { container } = render(<TechStack tech={tech} />)

    expect(container.querySelectorAll('svg').length).toBe(4)
    expect(container.querySelectorAll('img').length).toBe(2)
    expect(container.querySelector('.tech-text')).toBeNull()
  })
})
