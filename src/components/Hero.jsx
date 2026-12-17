import { useRef } from 'react'
import { Chart } from './Glyphs'
import { SITE, waLink } from '../site'

export default function Hero() {
  const stage = useRef(null)

  // Writes straight to CSS variables, so moving the lens never re-renders React.
  const move = (e) => {
    const r = stage.current.getBoundingClientRect()
    stage.current.style.setProperty('--lx', `${((e.clientX - r.left) / r.width) * 100}%`)
    stage.current.style.setProperty('--ly', `${((e.clientY - r.top) / r.height) * 100}%`)
    stage.current.dataset.held = 'true'
  }
  const release = () => {
    stage.current.style.removeProperty('--lx')
    stage.current.style.removeProperty('--ly')
    delete stage.current.dataset.held
  }

  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>Get your business seen clearly.</h1>
          <p>VisionTech designs and builds websites and online stores, then helps customers find them.</p>
          <div className="actions">
            <a className="btn btn-dye" href={waLink(SITE.lines[0])} target="_blank" rel="noreferrer">Message on WhatsApp</a>
            <a className="btn btn-line" href="#services">See services</a>
          </div>
        </div>
        <div className="stage" ref={stage} onPointerMove={move} onPointerDown={move} onPointerLeave={release} onPointerCancel={release}
          role="img" aria-label="An eye chart that spells VisionTech. It is blurred, except where a lens passes over it.">
          <Chart className="chart chart-blur" />
          <div className="lens-view"><Chart className="chart" /></div>
          <div className="lens-rim"><i /></div>
        </div>
      </div>
    </section>
  )
}
