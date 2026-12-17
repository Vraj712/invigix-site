import { useEffect, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import { CalendarBlankIcon } from '@phosphor-icons/react/dist/ssr/CalendarBlank'
import { CheckIcon } from '@phosphor-icons/react/dist/ssr/Check'
import { EnvelopeSimpleIcon } from '@phosphor-icons/react/dist/ssr/EnvelopeSimple'
import { HouseIcon } from '@phosphor-icons/react/dist/ssr/House'
import { ImagesIcon } from '@phosphor-icons/react/dist/ssr/Images'
import { MapPinIcon } from '@phosphor-icons/react/dist/ssr/MapPin'
import { PencilSimpleIcon } from '@phosphor-icons/react/dist/ssr/PencilSimple'
import { ShoppingCartIcon } from '@phosphor-icons/react/dist/ssr/ShoppingCart'
import { StarIcon } from '@phosphor-icons/react/dist/ssr/Star'
import { TagIcon } from '@phosphor-icons/react/dist/ssr/Tag'
import { TranslateIcon } from '@phosphor-icons/react/dist/ssr/Translate'
import { UsersIcon } from '@phosphor-icons/react/dist/ssr/Users'
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/ssr/WhatsappLogo'
import { WrenchIcon } from '@phosphor-icons/react/dist/ssr/Wrench'
import Go from './Go'
import Split from './Split'
import { SITE, waLink } from '../site'

const TYPES = {
  'Business website': [['Welcome', HouseIcon], ['Services', WrenchIcon], ['About us', UsersIcon], ['Contact', EnvelopeSimpleIcon]],
  'Online store': [['Shop front', HouseIcon], ['Products', TagIcon], ['Cart and checkout', ShoppingCartIcon], ['Contact', EnvelopeSimpleIcon]],
  'Booking website': [['Welcome', HouseIcon], ['Booking calendar', CalendarBlankIcon], ['Prices', TagIcon], ['Contact', EnvelopeSimpleIcon]],
  Portfolio: [['Introduction', HouseIcon], ['My work', ImagesIcon], ['About me', UsersIcon], ['Contact', EnvelopeSimpleIcon]],
}
const EXTRAS = [
  ['WhatsApp button', WhatsappLogoIcon], ['Photo gallery', ImagesIcon], ['Customer reviews', StarIcon],
  ['Second language', TranslateIcon], ['Blog', PencilSimpleIcon], ['Map', MapPinIcon],
]

export default function Planner() {
  const [type, setType] = useState('Business website')
  const [extras, setExtras] = useState(['WhatsApp button'])
  // The choices at the top of the page start the plan.
  useEffect(() => {
    const pick = (e) => setType(e.detail)
    addEventListener('vt-plan', pick)
    return () => removeEventListener('vt-plan', pick)
  }, [])
  const toggle = (x) => setExtras((e) => (e.includes(x) ? e.filter((y) => y !== x) : [...e, x]))
  const parts = [...TYPES[type], ...EXTRAS.filter(([n]) => extras.includes(n))]
  const message = `Hello VisionTech, I planned my website.\nType: ${type}\nParts: ${parts.map(([n]) => n).join(', ')}\n\nCan you send me a price?`

  return (
    <section className="planner" id="planner">
      <div className="wrap planner-grid">
        <div className="planner-form">
          <Split text="Plan your website right here." />
          <p className="lead">Choose what you need and watch the page come together. Then send us the plan.</p>
          <fieldset>
            <legend>What kind of website?</legend>
            <div className="chips">
              {Object.keys(TYPES).map((t) => (
                <label key={t} className="chip"><input type="radio" name="type" checked={type === t} onChange={() => setType(t)} /><span>{t}</span></label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Add anything else</legend>
            <div className="chips">
              {EXTRAS.map(([x]) => (
                <label key={x} className="chip"><input type="checkbox" checked={extras.includes(x)} onChange={() => toggle(x)} /><span><CheckIcon size={16} weight="bold" aria-hidden="true" />{x}</span></label>
              ))}
            </div>
          </fieldset>
          <Go href={waLink(SITE.lines[0], message)}>Send this plan on WhatsApp</Go>
        </div>
        <MotionConfig reducedMotion="user">
          <div className="sheet" aria-live="polite" aria-label="Your plan">
            <div className="sheet-top"><strong>{type}</strong><span>{parts.length} parts</span></div>
            <ul>
              <AnimatePresence mode="popLayout" initial={false}>
                {parts.map(([name, Icon], i) => (
                  <motion.li key={name} layout className={i === 0 ? 'tile tile-first' : `tile tile-${i % 4}`}
                    initial={{ opacity: 0, scale: 0.85, y: -30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}>
                    <Icon size={i === 0 ? 40 : 28} weight="duotone" aria-hidden="true" />{name}
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </MotionConfig>
      </div>
    </section>
  )
}
