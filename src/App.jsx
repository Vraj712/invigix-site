import { Logo, Chart } from './components/Glyphs'
import Hero from './components/Hero'
import Compare from './components/Compare'
import Services from './components/Services'
import Steps from './components/Steps'
import Contact from './components/Contact'

const LINKS = [['Services', '#services'], ['Our approach', '#about'], ['Process', '#process'], ['Contact', '#contact']]

export default function App() {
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
        <Compare />
        <Steps />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          <Chart className="foot-chart" />
          <nav aria-label="Footer">{LINKS.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
          <p>© 2026 VisionTech</p>
        </div>
      </footer>
    </>
  )
}
