import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowUpRight'
import Split from './Split'
import { PROJECTS } from '../site'

// Client projects, live or in progress. Hidden until there is at least one.
export default function Work() {
  if (!PROJECTS.length) return null
  return (
    <section className="work" id="work">
      <div className="wrap">
        <Split text="Our work." />
        <ul className="work-list">
          {PROJECTS.map((p) => {
            const body = (
              <>
                {p.image ? <img src={p.image} alt="" loading="lazy" width="800" height="500" /> : <span className="work-art" aria-hidden="true">{p.name.slice(0, 1)}</span>}
                <div>
                  <span className={`work-status ${p.status === 'Live' ? 'is-live' : ''}`}>{p.status}</span>
                  <h3>{p.name}</h3>
                  <p>{p.kind}{p.place ? `, ${p.place}` : ''}</p>
                </div>
                {p.url && <ArrowUpRightIcon className="work-go" size={22} weight="bold" aria-hidden="true" />}
              </>
            )
            return <li key={p.name} className="reveal">{p.url ? <a href={p.url} target="_blank" rel="noopener">{body}</a> : <div className="work-card">{body}</div>}</li>
          })}
        </ul>
      </div>
    </section>
  )
}
