import { useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'
import Split from './Split'
import { STEPS } from '../site'

const TRACK = 'M20 60C150 60 150 190 300 190S430 70 580 70 720 190 870 190 1010 40 1180 40'

export default function Process() {
  const section = useRef(null)
  const track = useRef(null)
  const trail = useRef(null)
  const ball = useRef(null)
  const [step, setStep] = useState(0)
  // Phones and short screens do not pin this section (it would not fit), so the ball
  // moves while the section scrolls past instead.
  const flat = typeof window !== 'undefined' && matchMedia('(max-width: 760px), (max-height: 640px)').matches
  const { scrollYProgress } = useScroll({ target: section, offset: flat ? ['start 0.75', 'end 0.85'] : ['start start', 'end end'] })

  // The ball follows the page scroll. It moves directly, without re-rendering React.
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const p = Math.min(1, Math.max(0, v))
    const length = track.current.getTotalLength()
    const at = track.current.getPointAtLength(length * p)
    ball.current.setAttribute('transform', `translate(${at.x} ${at.y - 25})`)
    trail.current.style.strokeDashoffset = 1.02 - p * 1.02
    setStep(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)))
  })

  return (
    <section className="process" id="process" ref={section}>
      <div className="process-pin">
        <div className="wrap">
          <span className="tag" aria-hidden="true">( How it works )</span>
          <Split text="From first message to live website." />
          <svg viewBox="0 -10 1200 225" aria-hidden="true">
            <path ref={track} d={TRACK} fill="none" stroke="#2a241e" strokeWidth="16" strokeLinecap="round" />
            <path ref={trail} className="trail" d={TRACK} pathLength="1" fill="none" stroke="var(--amber)" strokeWidth="16" strokeLinecap="round" />
            <g ref={ball} transform="translate(20 35)"><circle r="19" fill="var(--amber)" /><circle cx="-6" cy="-7" r="5" fill="#ffe0c2" /></g>
          </svg>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.name} className={i <= step ? 'on' : ''}><h3>{s.name}</h3><p>{s.body}</p></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
