// The V and T share one line: the T's top bar grows out of the V.
export function Mark({ v = 'var(--green)', t = 'var(--amber)', ...rest }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M6 10L19 40L32 10" stroke={v} />
      <path d="M32 10H43" stroke={t} />
    </svg>
  )
}

export default function Logo({ light }) {
  return <span className="logo"><Mark v={light ? '#fff' : undefined} />VisionTech</span>
}
