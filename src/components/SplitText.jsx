import { Fragment } from 'react'

export default function SplitText({ text, mode = 'word', as: Tag = 'span', className = '', delay = 0.04 }) {
  if (mode === 'letter') {
    // Harfler tek tek animasyonlanır ama kelimeler bölünmez:
    // her kelime kendi inline-block'unda kalır, satır sonu sadece boşluklarda olur
    const words = text.split(' ')
    let index = 0
    return (
      <Tag className={className}>
        {words.map((word, wi) => (
          <Fragment key={wi}>
            {wi > 0 && ' '}
            <span className="stw">
              {word.split('').map((ch, i) => (
                <span
                  key={i}
                  className="st"
                  style={{ animationDelay: `${(delay * index++).toFixed(3)}s` }}
                >
                  {ch}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
      </Tag>
    )
  }

  const items = text.split(' ')
  return (
    <Tag className={className}>
      {items.map((item, i) => (
        <span
          key={i}
          className="st"
          style={{ animationDelay: `${(delay * i).toFixed(3)}s` }}
        >
          {item}
          {'\u00A0'}
        </span>
      ))}
    </Tag>
  )
}
