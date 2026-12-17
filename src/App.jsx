import { useEffect } from 'react'
import Logo from './components/Logo'
import Hero from './components/Hero'
import Services from './components/Services'
import Planner from './components/Planner'
import Process from './components/Process'
import Faq from './components/Faq'
import Contact from './components/Contact'

const LINKS = [['Services', '#services'], ['Plan your website', '#planner'], ['Process', '#process'], ['Questions', '#questions'], ['Contact', '#contact']]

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
        </div>
      </header>
      <main id="main">
        <Hero />
        <Services />
        <Planner />
        <Process />
        <Faq />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          <Logo light />
          <nav aria-label="Footer">{LINKS.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
          <p>© 2026 VisionTech</p>
        </div>
      </footer>
    </>
  )
}
