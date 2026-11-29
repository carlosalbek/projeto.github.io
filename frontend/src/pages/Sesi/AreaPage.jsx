import { useParams } from 'react-router-dom'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import TopicoItem from '../../components/ui/TopicoItem'
import { secaoPreenchida } from '../../content'
import { TOPICOS, getArea } from '../../data/sesi'
import NotFound from '../NotFound'

function AreaPage() {
  const area = getArea(useParams().areaId)
  if (!area) return <NotFound />

  return (
    <>
      <Breadcrumbs itens={[{ label: 'Início', to: '/' }, { label: 'Portfólio SESI', to: '/sesi' }, { label: area.nome }]} />
      <h1 className="sesi-h1" style={{ '--cor': area.cor }}>
        <span className="sesi-h1-mark" />
        {area.nome}
      </h1>
      <p className="sesi-lead">{area.descricao}. Escolha uma das {TOPICOS.length} seções.</p>
      <ul className="sesi-topics">
        {TOPICOS.map((t, i) => (
          <li key={t.id}>
            <TopicoItem to={`/sesi/${area.id}/${t.id}`} cor={area.cor} topico={t} numero={i + 1} preenchido={secaoPreenchida(area.id, t.tipo)} />
          </li>
        ))}
      </ul>
    </>
  )
}

export default AreaPage
