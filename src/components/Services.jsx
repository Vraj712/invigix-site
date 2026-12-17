import { SERVICES } from '../site'

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <h2 className="reveal">Everything your business needs online.</h2>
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
