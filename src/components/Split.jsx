// A heading whose words slide up into place. Screen readers get the plain sentence.
export default function Split({ as: Tag = 'h2', text, letters = false, className = '' }) {
  let n = 0
  return (
    <Tag className={`split reveal ${className}`}>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span key={w} className="split-word">
            {(letters ? [...word] : [word]).map((part, i) => <i key={i} style={{ '--i': n++ }}>{part}</i>)}
          </span>
        ))}
      </span>
    </Tag>
  )
}
