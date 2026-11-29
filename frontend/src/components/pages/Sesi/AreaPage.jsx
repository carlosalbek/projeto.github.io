import { Navigate, useParams } from 'react-router-dom'
import Breadcrumbs from '../../components/sesi/Breadcrumbs'
import BimestreTabs from '../../components/sesi/BimestreTabs'
import TopicoItem from '../../components/sesi/TopicoItem'
import { contarSesi, getConteudoSesi, temConteudo } from '../../content'
import { TOPICOS, getArea, isBimestre } from '../../data/sesi'
import NotFound from '../NotFound'

// /sesi/:areaId/:bimestre — tópicos de uma área em um bimestre.
function AreaPage() {
  const { areaId, bimestre } = useParams()
  const area = getArea(areaId)
  const bim = Number(bimestre)

  if (!area) return <NotFound />
  if (!bimestre) return <Navigate to={`/sesi/${area.id}/1`} replace />
  if (!isBimestre(bimestre)) return <NotFound />

  return (
    <>
      <Breadcrumbs itens={[{ label: 'Início', to: '/' }, { label: 'Portfólio SESI', to: '/sesi' }, { label: area.nome }]} />
      <h1 className="sesi-h1" style={{ '--cor': area.cor }}>
        <span className="sesi-h1-mark" />
        {area.nome}
      </h1>
      <BimestreTabs area={area} atual={bim} />
      <p className="sesi-lead">{contarSesi(area.id, bim)} de {TOPICOS.length} seções com conteúdo neste bimestre.</p>
      <ul className="sesi-topics">
        {TOPICOS.map((t, i) => (
          <li key={t.id}><TopicoItem area={area} bim={bim} topico={t} numero={i + 1} preenchido={temConteudo(getConteudoSesi(area.id, bim, t.id))} /></li>
        ))}
      </ul>
    </>
  )
}
export default AreaPage
