import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => cleanup())

// jsdom bu API'leri sağlamıyor; bileşenler bunları koşulsuz çağırıyor.
class Observer {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}

globalThis.IntersectionObserver = globalThis.IntersectionObserver ?? Observer
globalThis.ResizeObserver = globalThis.ResizeObserver ?? Observer

globalThis.matchMedia =
  globalThis.matchMedia ??
  ((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return false
    },
  }))

globalThis.scrollTo = globalThis.scrollTo ?? (() => {})
Element.prototype.scrollTo = Element.prototype.scrollTo ?? function () {}
