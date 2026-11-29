import Breadcrumbs from '../../components/ui/Breadcrumbs'
import PerfilHeader from '../../components/portfolio/PerfilHeader'
import AreaCard from '../../components/ui/AreaCard'
import { AREAS, BIMESTRES, TOPICOS } from '../../data/sesi'

function SesiHome() {
  return (
    <>
      <Breadcrumbs itens={[{ label: 'Início', to: '/' }, { label: 'Portfólio SESI' }]} />
      <PerfilHeader cor="#34d399" />
      <h1 className="sesi-h1">Portfólio SESI</h1>
      <p className="sesi-lead">
        Escolha uma área de conhecimento. Cada uma tem {TOPICOS.length} seções, com os conteúdos
        organizados em {BIMESTRES.length} bimestres.
      </p>
      <div className="sesi-grid">
        {AREAS.map((a) => <AreaCard key={a.id} area={a} />)}
      </div>
    </>
  )
}
export default SesiHome
