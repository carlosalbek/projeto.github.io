import { useParams } from 'react-router-dom'
import TopicoArtigo from '../../components/portfolio/TopicoArtigo'
import SecaoQuemSouEu from '../../components/sections/SecaoQuemSouEu'
import SecaoFundamentos from '../../components/sections/SecaoFundamentos'
import SecaoParticipacao from '../../components/sections/SecaoParticipacao'
import SecaoPartes from '../../components/sections/SecaoPartes'
import SecaoConexoes from '../../components/sections/SecaoConexoes'
import Galeria from '../../components/galeria/Galeria'
import { getAprendizados, getReflexaoCritica } from '../../content'
import { TOPICOS, getArea, getTopico } from '../../data/sesi'
import NotFound from '../NotFound'

function Corpo({ topico, area }) {
  switch (topico.tipo) {
    case 'quemSouEu': return <SecaoQuemSouEu />
    case 'fundamentos': return <SecaoFundamentos area={area} />
    case 'participacao': return <SecaoParticipacao area={area} />
    case 'projetos': return <Galeria area={area} />
    case 'reflexaoCritica': return <SecaoPartes grupo="reflexaoCritica" dados={getReflexaoCritica(area.id)} area={area} />
    case 'conexoes': return <SecaoConexoes area={area} />
    case 'aprendizados': return <SecaoPartes grupo="aprendizados" dados={getAprendizados(area.id)} area={area} />
    default: return null
  }
}

function TopicPage() {
  const { areaId, topicoId } = useParams()
  const area = getArea(areaId)
  const topico = getTopico(topicoId)
  if (!area || !topico) return <NotFound />

  const idx = TOPICOS.findIndex((t) => t.id === topico.id)
  const vizinho = (t) => t && { nome: t.nome, to: `/sesi/${area.id}/${t.id}` }

  return (
    <TopicoArtigo
      topico={topico}
      cor={area.cor}
      etiqueta={area.nome}
      crumbs={[
        { label: 'Início', to: '/' },
        { label: 'Portfólio SESI', to: '/sesi' },
        { label: area.nome, to: `/sesi/${area.id}` },
        { label: topico.nome },
      ]}
      anterior={vizinho(TOPICOS[idx - 1])}
      proximo={vizinho(TOPICOS[idx + 1])}
    >
      <Corpo topico={topico} area={area} />
    </TopicoArtigo>
  )
}
export default TopicPage
