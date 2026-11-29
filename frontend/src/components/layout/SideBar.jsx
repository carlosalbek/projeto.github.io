import { Link, NavLink } from 'react-router-dom'

// menu = { raiz: {to, label}, titulo, links: [{to, label, cor?}] }
function Sidebar({ menu, aberto, onNavegar }) {
  return (
    <aside className={`sesi-sidebar ${aberto ? 'aberto' : ''}`}>
      <nav aria-label="Navegação" onClick={onNavegar}>
        <Link to="/" className="sesi-side-link">← Início</Link>
        <NavLink to={menu.raiz.to} end className="sesi-side-link">{menu.raiz.label}</NavLink>
        <p className="sesi-side-title">{menu.titulo}</p>
        {menu.links.map((l) => (
          <NavLink key={l.to} to={l.to} className="sesi-side-link">
            <span className="sesi-dot" style={{ background: l.cor }} />
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
export default Sidebar
