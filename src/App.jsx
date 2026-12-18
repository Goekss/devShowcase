import { useEffect, useCallback, useRef, useState } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { flushSync } from 'react-dom'
import Lenis from 'lenis'
import Nav from './components/Nav.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Stack from './pages/Stack.jsx'
import Resume from './pages/Resume.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Contact from './pages/Contact.jsx'
import Sitemap from './pages/Sitemap.jsx'
import CookieBanner from './components/CookieBanner';
import DatenschutzModal from './components/DatenschutzModal.jsx';
import CookieSettings from './components/CookieSettings.jsx';
import { trackPageView } from './consent.js';


// Orijinalin top bar buzlu cam efekti: 8 katmanlı gradyan blur (0.0625px → 8px)
const TOP_BLUR_LAYERS = [
  { blur: 0.0625, mask: 'linear-gradient(to top, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 12.5%, rgba(0, 0, 0, 1) 25%, rgba(0, 0, 0, 0) 37.5%)' },
  { blur: 0.125, mask: 'linear-gradient(to top, rgba(0, 0, 0, 0) 12.5%, rgba(0, 0, 0, 1) 25%, rgba(0, 0, 0, 1) 37.5%, rgba(0, 0, 0, 0) 50%)' },
  { blur: 0.25, mask: 'linear-gradient(to top, rgba(0, 0, 0, 0) 25%, rgba(0, 0, 0, 1) 37.5%, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 0) 62.5%)' },
  { blur: 0.5, mask: 'linear-gradient(to top, rgba(0, 0, 0, 0) 37.5%, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 1) 62.5%, rgba(0, 0, 0, 0) 75%)' },
  { blur: 1, mask: 'linear-gradient(to top, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 1) 62.5%, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 0) 87.5%)' },
  { blur: 2, mask: 'linear-gradient(to top, rgba(0, 0, 0, 0) 62.5%, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 1) 87.5%, rgba(0, 0, 0, 0) 100%)' },
  { blur: 4, mask: 'linear-gradient(to top, rgba(0, 0, 0, 0) 75%, rgba(0, 0, 0, 1) 87.5%, rgba(0, 0, 0, 1) 100%)' },
  { blur: 8, mask: 'linear-gradient(to top, rgba(0, 0, 0, 0) 87.5%, rgba(0, 0, 0, 1) 100%)' },
]

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const lenisRef = useRef(null)
  // Geçiş sürerken scroll'a dokunmamak için işaret
  const navBusyRef = useRef(false)
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  useEffect(() => {
    const openPrivacy = () => {
      setIsSettingsOpen(false)
      setIsPrivacyOpen(true)
    }
    const openSettings = () => {
      setIsPrivacyOpen(false)
      setIsSettingsOpen(true)
    }
    window.addEventListener('open-datenschutz', openPrivacy)
    window.addEventListener('open-cookie-settings', openSettings)
    return () => {
      window.removeEventListener('open-datenschutz', openPrivacy)
      window.removeEventListener('open-cookie-settings', openSettings)
    }
  }, [])

  // Modal açıkken sayfa arkada kaymasın; ESC ile kapanabilsin.
  const modalOpen = isPrivacyOpen || isSettingsOpen
  useEffect(() => {
    if (!modalOpen) return undefined
    const lenis = lenisRef.current
    if (lenis) lenis.stop()
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return
      setIsPrivacyOpen(false)
      setIsSettingsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      const current = lenisRef.current
      if (current) current.start()
    }
  }, [modalOpen])

  // SPA: Seitenaufrufe werden nicht vom Browser gemeldet, daher selbst zählen
  // (nur wenn Analyse-Einwilligung vorliegt, siehe consent.js).
  useEffect(() => {
    trackPageView(location.pathname)
  }, [location.pathname])

  const resetScrollNow = useCallback(() => {
    const lenis = lenisRef.current
    if (lenis) {
      // Yeni sayfanın yüksekliği değiştiği için limitleri tazele,
      // sonra konumu zorla en üste al (devam eden animasyonu kes).
      lenis.resize()
      lenis.scrollTo(0, { immediate: true, force: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [])

  const navigateWithTransition = useCallback(
    (to, options) => {
      // Scroll sıfırlama geçişin İÇİNDE: eski sayfanın anlık görüntüsü bulunduğu
      // konumda kalır (yukarı sıçrama görünmez), yeni sayfa en üstten yakalanır.
      const commit = () => {
        flushSync(() => navigate(to, options))
        resetScrollNow()
      }
      // Mobil: View-Transition-Snapshots + Adressleiste machen Probleme, daher
      // derselbe Wipe-Effekt rein per CSS (exit → commit → enter).
      const isMobile =
        typeof window !== 'undefined' && window.matchMedia('(max-width: 699px)').matches
      if (isMobile) {
        if (navBusyRef.current) return
        navBusyRef.current = true
        const root = document.documentElement
        root.classList.add('page-exit')
        window.setTimeout(() => {
          root.classList.remove('page-exit')
          commit()
          root.classList.add('page-enter')
          window.setTimeout(() => {
            root.classList.remove('page-enter')
            navBusyRef.current = false
          }, 480)
        }, 220)
        return
      }
      if (typeof document !== 'undefined' && document.startViewTransition) {
        navBusyRef.current = true
        const transition = document.startViewTransition(commit)
        // Tarayıcı geçişi iptal ederse (sekme görünür değilse vb.) aynı efekti
        // CSS ile taklit eden yedek animasyon devreye girer.
        transition.ready.catch(() => {
          const root = document.documentElement
          root.classList.add('page-wipe-fallback')
          window.setTimeout(() => root.classList.remove('page-wipe-fallback'), 700)
        })
        transition.finished
          .catch(() => {})
          .then(() => {
            navBusyRef.current = false
          })
      } else {
        commit()
      }
    },
    [navigate, resetScrollNow],
  )

  useEffect(() => {
    const onClick = (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest('a')
      if (!a) return
      const href = a.getAttribute('href')
      if (!href) return
      if (/^(https?:)?\/\//.test(href) || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) return
      if (a.target && a.target !== '_self') return
      e.preventDefault()
      navigateWithTransition(href)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [navigateWithTransition])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 3,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 0.8,
  touchMultiplier: 1,
    })
    lenisRef.current = lenis

    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Geri/ileri tuşlarında tarayıcı eski scroll konumunu geri yüklüyor ve
  // yeni sayfa "kaymış" görünüyor. SPA'da konumu biz yönettiğimiz için kapatıyoruz.
  useEffect(() => {
    if (typeof history === 'undefined' || !('scrollRestoration' in history)) return undefined
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    return () => {
      history.scrollRestoration = previous
    }
  }, [])

  useEffect(() => {
    // View-transition sürerken scroll'a dokunmak geçişi bozuyor;
    // o durumda sıfırlamayı geçişin kendi bitişi yapıyor.
    if (navBusyRef.current) return undefined
    const resetScroll = () => {
      const lenis = lenisRef.current
      if (lenis) {
        // Yeni sayfanın yüksekliği değiştiği için limitleri tazele,
        // sonra konumu zorla en üste al (devam eden animasyonu kes).
        lenis.resize()
        lenis.scrollTo(0, { immediate: true, force: true })
      } else {
        window.scrollTo(0, 0)
      }
    }
    // Yerleşim oturduktan sonra da bir kez daha sıfırla.
    resetScroll()
    const raf = requestAnimationFrame(resetScroll)
    return () => cancelAnimationFrame(raf)
  }, [location.pathname])

  return (
    <>
      <div className="grain" />
      <div className="top-blur" aria-hidden="true">
        {TOP_BLUR_LAYERS.map((layer, i) => (
          <div
            key={i}
            style={{
              zIndex: i + 1,
              maskImage: layer.mask,
              WebkitMaskImage: layer.mask,
              backdropFilter: `blur(${layer.blur}px)`,
              WebkitBackdropFilter: `blur(${layer.blur}px)`,
            }}
          />
        ))}
      </div>
      <Nav />
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:slug" element={<ProjectDetail />} />
        <Route path="/stack" element={<Stack />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/sitemap" element={<Sitemap />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <CookieBanner
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />
      <DatenschutzModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
      <CookieSettings isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </>
  )
}
