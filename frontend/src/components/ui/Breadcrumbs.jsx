import { Link } from 'react-router-dom'

function Breadcrumbs({ itens }) {
  return (
    <nav className="sesi-crumbs" aria-label="Você está em">
      {itens.map((c, i) => (
        <span key={i}>
          {c.to ? <Link to={c.to}>{c.label}</Link> : <strong>{c.label}</strong>}
          {i < itens.length - 1 && <span className="sep"> / </span>}
        </span>
      ))}
    </nav>
  )
}
export default Breadcrumbs
