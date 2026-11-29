import { Link, NavLink, useLocation } from 'react-router-dom'

function Sidebar({ menu, aberto, onNavegar }) {
  const { pathname } = useLocation()
  const areaId = pathname.split('/')[2]
  const secoes = menu.secoes?.(areaId)

  return (
    <aside className={`sesi-sidebar ${aberto ? 'aberto' : ''}`}>
      <nav aria-label="Navegação" onClick={onNavegar}>
        <Link to="/" className="sesi-side-link">← Início</Link>
        <NavLink to={menu.raiz.to} end className="sesi-side-link">{menu.raiz.label}</NavLink>
        <p className="sesi-side-title">{menu.titulo}</p>
        {menu.links.map((l) => (
          <NavLink key={l.to} to={l.to} end={Boolean(menu.secoes)} className="sesi-side-link">
            <span className="sesi-dot" style={{ background: l.cor }} />
            {l.label}
          </NavLink>
        ))}
        {secoes && (
          <>
            <p className="sesi-side-title">Seções · {secoes.titulo}</p>
            {secoes.links.map((l) => (
              <NavLink key={l.to} to={l.to} className="sesi-side-link sesi-side-sub">{l.label}</NavLink>
            ))}
          </>
        )}
      </nav>
    </aside>
  )
}
export default Sidebar
