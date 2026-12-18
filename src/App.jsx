import { useEffect } from 'react'
import Logo from './components/Logo'
import Hero from './components/Hero'
import Band from './components/Band'
import Statement from './components/Statement'
import Go from './components/Go'
import Services from './components/Services'
import Work from './components/Work'
import Planner from './components/Planner'
import Process from './components/Process'
import Faq from './components/Faq'
import Contact from './components/Contact'
import { SITE, waLink, PROJECTS } from './site'

const LINKS = [['Services', '#services'], ...(PROJECTS.length ? [['Our work', '#work']] : []), ['Planner', '#planner'], ['Process', '#process'], ['Questions', '#questions'], ['Contact', '#contact']]

export default function App() {
  useEffect(() => {
    const watch = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); watch.unobserve(e.target) }
    }), { threshold: 0.15 })
    document.querySelectorAll('.reveal').forEach((el) => watch.observe(el))
    return () => watch.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap">
          <a href="#home" aria-label="VisionTech home"><Logo /></a>
          <nav aria-label="Main">{LINKS.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
          <Go small href={waLink(SITE.lines[0])}>Message us</Go>
        </div>
      </header>
      <main id="main">
        <Hero />
        <Band />
        <Statement />
        <Services />
        <Work />
        <Planner />
        <Process />
        <Faq />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          <nav aria-label="Footer">{LINKS.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
          <p><a href="/privacy">Privacy</a><a href="/terms">Terms</a>© 2026 VisionTech</p>
          <Logo className="logo-huge" />
        </div>
      </footer>
    </>
  )
}
