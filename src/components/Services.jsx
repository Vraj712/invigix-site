import Split from './Split'
import { SERVICES } from '../site'

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <span className="tag" aria-hidden="true">( Services )</span>
        <Split text="Everything your business needs online." />
        <ul className="bento">
          {SERVICES.map((s) => (
            <li key={s.id} className={`cell cell-${s.id} reveal`}>
              <div><h3>{s.name}</h3><p>{s.body}</p></div>
              <img src={`/art/${s.id}.webp`} alt="" width="1000" height="800" loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
