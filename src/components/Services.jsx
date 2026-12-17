import { SERVICES } from '../site'

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <h2 className="small-title">What we do, from the top line down</h2>
        <ol className="lines">
          {SERVICES.map((s, i) => (
            <li key={s.name} className={`line line-${i + 1}`}>
              <h3>{s.name}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
