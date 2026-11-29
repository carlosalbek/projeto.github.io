import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home/Home'
import NotFound from '../pages/NotFound'
import PortfolioLayout from '../components/layout/PortfolioLayout'
import { menuSenai, menuSesi } from '../components/layout/menus'
import SesiHome from '../pages/Sesi/SesiHome'
import AreaPage from '../pages/Sesi/AreaPage'
import TopicPage from '../pages/Sesi/TopicPage'
import SenaiHome from '../pages/Senai/SenaiHome'
import SenaiTopicPage from '../pages/Senai/SenaiTopicPage'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/sesi" element={<PortfolioLayout menu={menuSesi} />}>
        <Route index element={<SesiHome />} />
        <Route path=":areaId" element={<AreaPage />} />
        <Route path=":areaId/:bimestre" element={<AreaPage />} />
        <Route path=":areaId/:bimestre/:topicoId" element={<TopicPage />} />
      </Route>

      <Route path="/senai" element={<PortfolioLayout menu={menuSenai} />}>
        <Route index element={<SenaiHome />} />
        <Route path=":topicoId" element={<SenaiTopicPage />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
export default AppRoutes
