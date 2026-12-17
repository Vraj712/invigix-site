import { PlusIcon } from '@phosphor-icons/react/dist/ssr/Plus'
import Split from './Split'
import { FAQ } from '../site'

export default function Faq() {
  return (
    <section className="faq" id="questions">
      <div className="wrap faq-grid">
        <Split text="Good questions to ask first." />
        <div className="reveal">
          {FAQ.map(([q, a]) => (
            <details key={q} name="faq"><summary>{q}<PlusIcon size={24} weight="bold" aria-hidden="true" /></summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  )
}
