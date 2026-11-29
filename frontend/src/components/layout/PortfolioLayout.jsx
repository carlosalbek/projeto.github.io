import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Topbar from './TopBar'
import Sidebar from './SideBar'
import '../../styles/sesi.css'

function PortfolioLayout({ menu }) {
  const [aberto, setAberto] = useState(false)
  return (
    <div className="sesi">
      <Topbar menuAberto={aberto} onToggleMenu={() => setAberto((v) => !v)} />
      <Sidebar menu={menu} aberto={aberto} onNavegar={() => setAberto(false)} />
      {aberto && <div className="sesi-overlay" onClick={() => setAberto(false)} aria-hidden="true" />}
      <main className="sesi-main">
        <Outlet />
      </main>
    </div>
  )
}
export default PortfolioLayout
