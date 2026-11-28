// Компонент Header — функціональний (function). Отримує дані через props.
function Header({ title, fullName }) {
  return (
    <header className="page-header">
      <h1>{title}</h1>
      <h2>{fullName}</h2>
    </header>
  )
}

export default Header
