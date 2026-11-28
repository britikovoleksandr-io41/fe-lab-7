// Компонент Image — функціональний (function). Ширина, адреса та підпис передаються через props.
function Image({ src, alt, width, href }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      <img className="photo" src={src} alt={alt} style={{ width: `${width}px` }} />
    </a>
  )
}

export default Image
