import { Fragment } from 'react'
import VikaAgentFlow from './VikaAgentFlow.jsx'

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

const TOKEN = /(<code>[\s\S]*?<\/code>|<strong>[\s\S]*?<\/strong>|<vika-flow\s*\/>)/g

// data.js içindeki düz metinlerde geçen <code>…</code>, <strong>…</strong> ve
// <vika-flow /> etiketlerini ve HTML varlıklarını (&ndash; vb.) gerçek öğelere çevirir.
function renderParts(text) {
  return text.split(TOKEN).map((part, i) => {
    const code = part.match(/^<code>([\s\S]*?)<\/code>$/)
    if (code) return <code key={i}>{code[1]}</code>
    const strong = part.match(/^<strong>([\s\S]*?)<\/strong>$/)
    if (strong) return <strong key={i}>{renderParts(strong[1])}</strong>
    if (/^<vika-flow\s*\/>$/.test(part)) return <VikaAgentFlow key={i} />
    return <Fragment key={i}>{part}</Fragment>
  })
}

export default function RichText({ text }) {
  if (!text) return null
  return renderParts(decode(text))
}
