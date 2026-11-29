import { Link } from 'react-router-dom'

function Topbar({ menuAberto, onToggleMenu }) {
  return (
    <header className="sesi-topbar">
      <button type="button" className="sesi-menu-btn" aria-label="Abrir menu" aria-expanded={menuAberto} onClick={onToggleMenu}>
        ☰
      </button>
      <Link to="/" className="sesi-brand">
        <span className="sesi-brand-logo" aria-hidden="true">P</span>
        Portfólio Digital do Estudante
      </Link>
    </header>
  )
}
export default Topbar
