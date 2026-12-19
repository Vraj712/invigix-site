import { useState } from 'react'
import { PhoneIcon } from '@phosphor-icons/react/dist/ssr/Phone'
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/ssr/WhatsappLogo'
import Split from './Split'
import { SITE, SERVICES, waLink } from '../site'

export default function Contact() {
  const [error, setError] = useState('')

  // Nothing is stored or sent to a server. The form only writes the WhatsApp message.
  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = f.get('name').trim()
    const about = f.get('about').trim()
    if (!name || !about) {
      setError(!name ? 'name' : 'about')
      e.currentTarget.elements[!name ? 'name' : 'about'].focus()
      return
    }
    setError('')
    const line = SITE.lines.find((l) => l.id === f.get('line'))
    const text = `Hello VisionTech, my name is ${name}.\nI need help with: ${f.get('service')}.\n\n${about}`
    window.open(waLink(line, text), '_blank', 'noopener')
  }

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <span className="tag" aria-hidden="true">( Contact )</span>
          <Split text="Let us build your website." />
          <ul className="phones">
            {SITE.lines.map((l) => (
              <li key={l.id}>
                <span>{l.place}</span>
                <strong>{l.label}</strong>
                <div>
                  <a href={waLink(l)} target="_blank" rel="noreferrer"><WhatsappLogoIcon size={20} aria-hidden="true" />WhatsApp<span className="sr"> {l.place}</span></a>
                  <a href={`tel:+${l.e164}`}><PhoneIcon size={20} aria-hidden="true" />Call<span className="sr"> {l.place}</span></a>
                </div>
              </li>
            ))}
          </ul>
          {SITE.email && <a className="email" href={`mailto:${SITE.email}`}>{SITE.email}</a>}
        </div>
        <form onSubmit={submit} noValidate>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" aria-invalid={error === 'name'} aria-describedby={error === 'name' ? 'err' : undefined} />
          {error === 'name' && <p className="err" id="err">Please add your name.</p>}

          <label htmlFor="service">What do you need?</label>
          <select id="service" name="service">
            {SERVICES.map((s) => <option key={s.name}>{s.name}</option>)}
            <option>Something else</option>
          </select>

          <label htmlFor="project">About your project</label>
          <textarea id="project" name="about" rows="4" aria-invalid={error === 'about'} aria-describedby={error === 'about' ? 'err' : undefined} />
          {error === 'about' && <p className="err" id="err">Please add a sentence about your project.</p>}

          <fieldset>
            <legend>Send to our number in</legend>
            {SITE.lines.map((l, i) => (
              <label key={l.id}><input type="radio" name="line" value={l.id} defaultChecked={i === 0} />{l.place}</label>
            ))}
          </fieldset>
          <button className="btn btn-green" type="submit">Open in WhatsApp</button>
          <p className="hint">This opens WhatsApp with your message ready. You press send. We use what you send only to reply and plan your project. See our <a href="/privacy">privacy policy</a>.</p>
        </form>
      </div>
    </section>
  )
}
