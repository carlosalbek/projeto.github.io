import Breadcrumbs from '../../components/sesi/Breadcrumbs'
import PerfilHeader from '../../components/portfolio/PerfilHeader'
import AreaCard from '../../components/sesi/AreaCard'
import { AREAS, TOPICOS } from '../../data/sesi'

function SesiHome() {
  return (
    <>
      <Breadcrumbs itens={[{ label: 'Início', to: '/' }, { label: 'Portfólio SESI' }]} />
      <PerfilHeader cor="#2563eb" />
      <h1 className="sesi-h1">Portfólio SESI</h1>
      <p className="sesi-lead">
        Escolha uma área de conhecimento. Em cada uma, o conteúdo é organizado por bimestre
        e dividido em {TOPICOS.length} seções.
      </p>
      <div className="sesi-grid">
        {AREAS.map((a) => <AreaCard key={a.id} area={a} />)}
      </div>
    </>
  )
}
export default SesiHome
