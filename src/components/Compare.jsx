import { useState } from 'react'

const NOTES = {
  1: ['Everything shouts, so nothing is heard.', 'The opening hours are hidden in a paragraph.', 'Four buttons compete for one click.'],
  2: ['One message, readable at a glance.', 'The opening hours are where people look first.', 'One clear next step.'],
}

function PageOne() {
  return (
    <div className="demo demo-one">
      <div className="d1-top">*** WELCOME TO OUR WEBSITE ***</div>
      <div className="d1-nav">Home | About | News | Gallery | Links | Offers | Blog | Contact</div>
      <div className="d1-main">
        <b>Best Bread!!! Best Cakes!!! Best Prices!!!</b>
        <p>We are a bakery and we make many kinds of bread and cakes and other products for all occasions. We are open from 7 in the morning until 2 in the afternoon from Tuesday until Sunday but not on Monday. Please call or visit or send a message or fill in the form for more information about our products.</p>
        <div className="d1-btns"><span>CLICK HERE</span><span>More info</span><span>ORDER!!</span><span>Subscribe</span></div>
      </div>
    </div>
  )
}

function PageTwo() {
  return (
    <div className="demo demo-two">
      <div className="d2-top"><b>Corner Bakery</b><span>Menu</span></div>
      <div className="d2-main">
        <strong>Fresh bread, every morning.</strong>
        <p>Open Tuesday to Sunday<br />7:00 to 14:00</p>
        <span className="d2-btn">Order for pickup</span>
      </div>
    </div>
  )
}

export default function Compare() {
  const [pick, setPick] = useState(1)
  return (
    <section className="compare" id="about">
      <div className="wrap">
        <h2>Which is better, one or two?</h2>
        <p className="lead">Opticians ask it to find the right lens. We ask it about every page we make. Try it on this sample bakery site.</p>
        <div className="compare-grid">
          <div className="phoropter">
            <div className="aperture" key={pick}>{pick === 1 ? <PageOne /> : <PageTwo />}</div>
          </div>
          <div className="verdict">
            <div className="switch" role="group" aria-label="Choose a version of the sample site">
              {[1, 2].map((n) => (
                <button key={n} type="button" aria-pressed={pick === n} aria-label={`Show version ${n}`} onClick={() => setPick(n)}>{n}</button>
              ))}
            </div>
            <ul aria-live="polite">{NOTES[pick].map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
