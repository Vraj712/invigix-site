import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowUpRight'

// Main button: the arrow disc grows to fill the button on hover.
export default function Go({ href, children, small }) {
  return (
    <a className={`go ${small ? 'go-small' : ''}`} href={href} target="_blank" rel="noreferrer">
      <span>{children}</span><i><ArrowUpRightIcon size={small ? 18 : 22} weight="bold" aria-hidden="true" /></i>
    </a>
  )
}
