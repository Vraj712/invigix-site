// VisionTech letterforms. Each letter sits on the 5 x 5 grid used for eye-test charts.
const fill = (d) => <path d={d} fill="currentColor" />
const line = (d) => <path d={d} fill="none" stroke="currentColor" strokeWidth="1" />

const GLYPHS = {
  V: [5, fill('M0 0H1.12L2.5 3.55 3.88 0H5L3.06 5H1.94Z')],
  I: [3, fill('M0 0H3V1H2V4H3V5H0V4H1V1H0Z')],
  S: [5, line('M4.5 1.6C4.5 .9 4 .5 3.2 .5H1.75A1 1 0 0 0 1.75 2.5H3.25A1 1 0 0 1 3.25 4.5H1.8C1 4.5 .5 4.1 .5 3.4')],
  O: [5, <circle cx="2.5" cy="2.5" r="2" fill="none" stroke="currentColor" strokeWidth="1" />],
  N: [5, fill('M0 0H1.1L4 3.45V0H5V5H3.9L1 1.55V5H0Z')],
  T: [5, fill('M0 0H5V1H3V5H2V1H0Z')],
  E: [5, fill('M0 0H5V1H1V2H4.4V3H1V4H5V5H0Z')],
  C: [5, line('M4.03 1.214A2 2 0 1 0 4.03 3.786')],
  H: [5, fill('M0 0H1V2H4V0H5V5H4V3H1V5H0Z')],
}

// eslint-disable-next-line react-refresh/only-export-components
export function measure(word, gap) {
  return [...word].reduce((w, c) => w + GLYPHS[c][0] + gap, -gap)
}

export function Word({ text, x = 0, y = 0, size = 1, gap = 1.2 }) {
  let at = 0
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {[...text].map((c, i) => {
        const el = <g key={i} transform={`translate(${+at.toFixed(2)} 0)`}>{GLYPHS[c][1]}</g>
        at += GLYPHS[c][0] + gap
        return el
      })}
    </g>
  )
}

// The symbol: a V seen through a lens.
export function Mark({ lens = 'var(--dye)', ink = 'var(--cobalt)', ...rest }) {
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true" {...rest}>
      <circle cx="5" cy="5" r="5" fill={lens} />
      <g style={{ color: ink }}><Word text="V" x={2.25} y={2.5} size={1.1} /></g>
    </svg>
  )
}

export function Logo({ lens, ink }) {
  return (
    <span className="logo">
      <Mark lens={lens} ink={ink} />
      <svg className="logo-word" viewBox={`0 0 ${measure('VISIONTECH', 1.3)} 5`} aria-hidden="true">
        <Word text="VISIONTECH" gap={1.3} />
      </svg>
    </span>
  )
}

const ROWS = [
  ['V', 40, 0],
  ['IS', 25, 236],
  ['ION', 16.6, 394],
  ['TECH', 11.6, 508],
]
const CHART_W = 400
const CHART_H = 566

// The stacked logo: 1 + 2 + 3 + 4 letters.
export function Chart(props) {
  return (
    <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} aria-hidden="true" {...props}>
      {ROWS.map(([t, s, y]) => (
        <Word key={t} text={t} size={s} y={y} x={(CHART_W - measure(t, 1.6) * s) / 2} gap={1.6} />
      ))}
    </svg>
  )
}
