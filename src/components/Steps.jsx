import { STEPS } from '../site'

export default function Steps() {
  return (
    <section className="steps" id="process">
      <div className="wrap">
        <h2>It gets clearer as we go.</h2>
        <ol className="focus-row">
          {STEPS.map((s, i) => (
            <li key={s.name}>
              <h3 className={`focus-${i}`}>{s.name}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
