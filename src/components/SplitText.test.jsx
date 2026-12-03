import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import SplitText from './SplitText.jsx'

describe('SplitText', () => {
  it('letter modunda harfleri kelime sarmalayıcıları içine koyar', () => {
    const { container } = render(<SplitText text="Kompetenzen" mode="letter" />)
    const words = container.querySelectorAll('.stw')

    expect(words).toHaveLength(1)
    expect([...words[0].querySelectorAll('.st')].map((el) => el.textContent).join('')).toBe(
      'Kompetenzen'
    )
  })

  it('çok kelimeli başlıkta her kelime ayrı sarılır', () => {
    const { container } = render(<SplitText text="Über mich Jetzt" mode="letter" />)
    const words = [...container.querySelectorAll('.stw')].map((el) => el.textContent)

    expect(words).toEqual(['Über', 'mich', 'Jetzt'])
  })
})
