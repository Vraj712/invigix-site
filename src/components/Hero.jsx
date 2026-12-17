import { useEffect, useRef, useState } from 'react'
import { SITE, waLink } from '../site'

export default function Hero() {
  const canvas = useRef(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    let stop
    let gone = false
    import('./ringsScene').then(({ startRings }) => {
      if (gone) return
      stop = startRings(canvas.current, { still: matchMedia('(prefers-reduced-motion: reduce)').matches })
      setLive(true)
    }).catch(() => {}) // No 3D support: the still picture stays in place.
    return () => { gone = true; stop?.() }
  }, [])

  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>A better website for your business.</h1>
          <p>VisionTech designs and builds websites and online stores, then helps customers find them.</p>
          <div className="actions">
            <a className="btn btn-green" href={waLink(SITE.lines[0])} target="_blank" rel="noreferrer">Message on WhatsApp</a>
            <a className="btn btn-line" href="#planner">Plan your website</a>
          </div>
        </div>
        <div className={`rings ${live ? 'is-live' : ''}`} aria-hidden="true">
          <img src="/art/rings.webp" alt="" width="1200" height="1200" fetchPriority="high" />
          <canvas ref={canvas} />
        </div>
      </div>
    </section>
  )
}
