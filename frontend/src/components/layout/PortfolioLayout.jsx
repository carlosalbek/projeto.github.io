import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Topbar from './/TopBar'
import Sidebar from './SideBar'
import '../../styles/sesi.css'

// Layout das rotas /sesi/* e /senai/*: topo + barra lateral (menu) + conteúdo.
function PortfolioLayout({ menu }) {
  const [aberto, setAberto] = useState(false)
  return (
    <div className="sesi">
      <Topbar menuAberto={aberto} onToggleMenu={() => setAberto((v) => !v)} />
      <Sidebar menu={menu} aberto={aberto} onNavegar={() => setAberto(false)} />
      <main className="sesi-main">
        <Outlet />
      </main>
    </div>
  )
}
export default PortfolioLayout
