import { useEffect, useRef, useState } from 'react'
import { ArrowDownIcon } from '@phosphor-icons/react/dist/ssr/ArrowDown'
import Split from './Split'
import Go from './Go'
import { SITE, waLink } from '../site'

const STARTS = ['Business website', 'Online store', 'Booking website', 'Portfolio']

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
      <Split as="h1" text="Websites that work." letters />
      <div className={`rings ${live ? 'is-live' : ''}`} aria-hidden="true">
        <img src="/art/rings.webp" alt="" width="1200" height="1200" fetchPriority="high" />
        <canvas ref={canvas} />
      </div>
      <div className="wrap hero-foot">
        <div className="hero-copy">
          <p>VisionTech designs and builds websites and online stores, then helps customers find them.</p>
          <Go href={waLink(SITE.lines[0])}>Message on WhatsApp</Go>
        </div>
        <div className="starts">
          <p>What do you want to build?</p>
          {STARTS.map((s) => (
            <a key={s} href="#planner" onClick={() => dispatchEvent(new CustomEvent('vt-plan', { detail: s }))}>{s}<ArrowDownIcon size={18} weight="bold" aria-hidden="true" /></a>
          ))}
        </div>
      </div>
    </section>
  )
}
