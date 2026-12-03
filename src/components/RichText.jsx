import { Fragment } from 'react'

const ENTITIES = {
  '&ndash;': '\u2013',
  '&mdash;': '\u2014',
  '&nbsp;': '\u00a0',
  '&amp;': '&',
  '&quot;': '"',
  '&#39;': "'",
  '&lt;': '<',
  '&gt;': '>',
}

const decode = (text) => text.replace(/&[a-z#0-9]+;/gi, (match) => ENTITIES[match] ?? match)

// data.js içindeki düz metinlerde geçen <code>…</code> etiketlerini ve
// HTML varlıklarını (&ndash; vb.) gerçek öğelere çevirir.
export default function RichText({ text }) {
  if (!text) return null
  return decode(text)
    .split(/(<code>[\s\S]*?<\/code>)/g)
    .map((part, i) => {
      const code = part.match(/^<code>([\s\S]*?)<\/code>$/)
      if (code) return <code key={i}>{code[1]}</code>
      return <Fragment key={i}>{part}</Fragment>
    })
}
