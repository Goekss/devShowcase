import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import RichText from './RichText.jsx'

describe('RichText', () => {
  it('<strong> etiketini vurgulu öğeye çevirir', () => {
    const { container } = render(<RichText text="Intro &mdash; <strong>Agent-Workflow</strong>" />)
    const strong = container.querySelector('strong')

    expect(strong?.textContent).toBe('Agent-Workflow')
    expect(container.textContent).toBe('Intro — Agent-Workflow')
  })

  it('<code> etiketi ile vurgu aynı metinde birlikte çalışır', () => {
    const { container } = render(
      <RichText text="<strong>Agent</strong> nutzt <code>Vika__Model</code>" />
    )

    expect(container.querySelector('strong')?.textContent).toBe('Agent')
    expect(container.querySelector('code')?.textContent).toBe('Vika__Model')
    expect(container.textContent).toBe('Agent nutzt Vika__Model')
  })

  it('vurgu içindeki <vika-flow /> etiketini akış bileşenine çevirir', () => {
    const { container } = render(<RichText text="<strong>Agent<vika-flow /></strong>" />)

    expect(container.querySelector('strong .vika-flow')).not.toBeNull()
  })
})
