import { PlusIcon } from '@phosphor-icons/react/dist/ssr/Plus'
import { FAQ } from '../site'

export default function Faq() {
  return (
    <section className="faq" id="questions">
      <div className="wrap faq-grid">
        <h2 className="reveal">Good questions to ask first.</h2>
        <div className="reveal">
          {FAQ.map(([q, a]) => (
            <details key={q} name="faq"><summary>{q}<PlusIcon size={24} weight="bold" aria-hidden="true" /></summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  )
}
