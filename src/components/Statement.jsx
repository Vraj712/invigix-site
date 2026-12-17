import { useRef } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'

const PARTS = ['We', 'design', { art: 'web' }, 'it,', 'build', { art: 'app' }, 'it', 'and', 'help', 'it', 'grow.', { art: 'grow' }, 'You', 'run', 'your', 'business.']

// Words light up one by one as the page scrolls.
export default function Statement() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => ref.current.style.setProperty('--p', v))
  return (
    <section className="statement">
      <div className="wrap">
        <p ref={ref} style={{ '--n': PARTS.length }}>
          {PARTS.map((p, i) => (
            <span key={i} style={{ '--i': i }}>{p.art ? <img src={`/art/${p.art}.webp`} alt="" width="1000" height="800" loading="lazy" /> : p}{' '}</span>
          ))}
        </p>
      </div>
    </section>
  )
}
