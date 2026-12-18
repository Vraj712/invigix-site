import Logo from './components/Logo'
import { SITE } from './site'

const UPDATED = '18 December 2026'

const Out = ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children}</a>

function Who() {
  return (
    <>
      <p>
        VisionTech{SITE.owner && ` is run by ${SITE.owner}`}{SITE.address && `, ${SITE.address}`}.
        {SITE.registration && ` ${SITE.registration}.`} You can reach us here:
      </p>
      <ul>
        {SITE.email && <li>Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
        {SITE.lines.map((l) => <li key={l.id}>{l.place}: <a href={`tel:+${l.e164}`}>{l.label}</a> (phone or WhatsApp)</li>)}
      </ul>
    </>
  )
}

function Privacy() {
  return (
    <article>
      <h1>Privacy policy</h1>
      <p className="date">Last updated {UPDATED}</p>
      <p>This page explains what personal information VisionTech receives, why we use it, and what you can ask us to do with it.</p>

      <h2>Who is responsible</h2>
      <Who />

      <h2>When you visit this website</h2>
      <p>This website sets no cookies. It has no advertising trackers and no visitor statistics.</p>
      <p>Our hosting company, Vercel, receives technical details with every visit, such as your IP address, your browser type and the time. It needs these to show you the page and keep the service secure. Vercel is based in the United States. See <Out href="https://vercel.com/legal/privacy-policy">Vercel’s privacy notice</Out>.</p>

      <h2>When you use the form or the planner</h2>
      <p>What you type stays in your browser until you press the button. The button opens WhatsApp with your message written for you. We receive nothing until you press send in WhatsApp.</p>

      <h2>When you message or call us</h2>
      <p>We receive your phone number, your name and anything you tell us about your project. We use this to:</p>
      <ul>
        <li>answer you and prepare a price, because you asked us to before making an agreement;</li>
        <li>carry out the work you order, because we need it to keep our agreement with you;</li>
        <li>keep invoices and tax records, because the law requires it;</li>
        <li>deal with problems or legal claims, because we have a legitimate interest in protecting the business.</li>
      </ul>
      <p>You do not have to give us this information, but we cannot reply or prepare a price without it.</p>

      <h2>Who else receives it</h2>
      <p>We do not sell your information. WhatsApp carries the messages you send us and uses information under <Out href="https://www.whatsapp.com/legal/">its own terms and privacy policy</Out>. We share information with other companies, such as an accountant or a hosting provider, only when the work or the law needs it.</p>
      <p>We have a phone line in Malta and one in India. If you contact the Indian number, your information may be handled in India, which is outside the European Economic Area. To avoid this, use the Malta number.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Messages that do not lead to a project: up to 12 months after our last contact.</li>
        <li>Project information: for as long as we work together, and afterwards for as long as a legal claim could be made.</li>
        <li>Invoices and tax records: for as long as tax law requires.</li>
      </ul>

      <h2>Your rights</h2>
      <p>You can ask us to show you the information we hold about you, correct it, delete it, limit how we use it, or give you a copy to take elsewhere. You can also object to how we use it. Contact us in any way listed above. We reply within one month.</p>
      <p>If you are unhappy with our answer, you can complain to the <Out href="https://idpc.org.mt/">Information and Data Protection Commissioner</Out> in Malta, or to the data protection authority where you live.</p>

      <h2>Changes</h2>
      <p>If we change how we use information, we will update this page and the date at the top.</p>
    </article>
  )
}

function Terms() {
  return (
    <article>
      <h1>Website terms</h1>
      <p className="date">Last updated {UPDATED}</p>
      <p>These terms cover your use of this website. Work that we do for you is covered by the separate written agreement we make with you.</p>

      <h2>Who we are</h2>
      <Who />

      <h2>Plans and prices</h2>
      <p>The website planner helps you describe what you need. Sending us a plan is not an order, and it does not commit you to pay anything. An agreement starts only when we have both accepted the work, the price and the payment dates in writing.</p>

      <h2>Using this website</h2>
      <p>You may read, share and link to this website. Please do not try to damage it, break into it or use it for anything illegal.</p>

      <h2>Our content</h2>
      <p>The VisionTech logo, text, pictures and design belong to us or are used with permission. Please ask before you copy them for your own business.</p>

      <h2>Information on this website</h2>
      <p>We try to keep this website correct and available, but we cannot promise that it will always be free of mistakes or interruptions. It links to other services, such as WhatsApp, which have their own terms.</p>

      <h2>Responsibility</h2>
      <p>Nothing in these terms limits responsibility that the law does not allow us to limit, or takes away rights you have as a consumer.</p>

      <h2>Law</h2>
      <p>The law of Malta applies to these terms. If you are a consumer, you also keep the protection of the law of the country where you live.</p>

      <h2>Privacy</h2>
      <p>Our <a href="/privacy">privacy policy</a> explains how we use personal information.</p>
    </article>
  )
}

function Missing() {
  return (
    <article>
      <h1>This page does not exist.</h1>
      <p className="date">The link may be old or typed wrongly.</p>
      <p><a href="/">Go to the VisionTech home page</a></p>
    </article>
  )
}

const PAGES = { privacy: Privacy, terms: Terms, 404: Missing }
const LINKS = [['Services', '/#services'], ['Planner', '/#planner'], ['Questions', '/#questions'], ['Contact', '/#contact']]

export default function Legal({ page }) {
  const Page = PAGES[page]
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap">
          <a href="/" aria-label="VisionTech home"><Logo /></a>
          <nav aria-label="Main">{LINKS.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
          <a className="back" href="/">Back to home</a>
        </div>
      </header>
      <main id="main" className="legal"><div className="wrap"><Page /></div></main>
      <footer>
        <div className="wrap">
          <p><a href="/privacy">Privacy</a><a href="/terms">Terms</a>© 2026 VisionTech</p>
          <Logo className="logo-huge" />
        </div>
      </footer>
    </>
  )
}
