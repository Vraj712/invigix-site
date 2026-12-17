import { SERVICES } from '../site'

// Moving strip of services. Decoration only: the real list is in the Services section.
export default function Band() {
  const words = SERVICES.slice(0, 4).map((s) => s.name)
  return (
    <div className="band" aria-hidden="true">
      <div>{[0, 1].map((k) => <span key={k}>{words.map((w) => <b key={w}>{w}<i /></b>)}</span>)}</div>
    </div>
  )
}
