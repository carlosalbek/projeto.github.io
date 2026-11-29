import { useParams } from 'react-router-dom'
import TopicoArtigo from '../../components/portfolio/TopicoArtigo'
import SenaiConteudo from '../../components/portfolio/SenaiConteudo'
import { getConteudoSenai } from '../../content'
import { COR_SENAI, TOPICOS_SENAI, getTopicoSenai } from '../../data/senai'
import NotFound from '../NotFound'

function SenaiTopicPage() {
  const { topicoId } = useParams()
  const topico = getTopicoSenai(topicoId)
  if (!topico) return <NotFound />

  const idx = TOPICOS_SENAI.findIndex((t) => t.id === topico.id)
  const vizinho = (t) => t && { nome: t.nome, to: `/senai/${t.id}` }

  return (
    <TopicoArtigo
      topico={topico}
      cor={COR_SENAI}
      etiqueta="Portfólio SENAI"
      crumbs={[{ label: 'Início', to: '/' }, { label: 'Portfólio SENAI', to: '/senai' }, { label: topico.nome }]}
      anterior={vizinho(TOPICOS_SENAI[idx - 1])}
      proximo={vizinho(TOPICOS_SENAI[idx + 1])}
    >
      <SenaiConteudo conteudo={getConteudoSenai(topico.id)} />
    </TopicoArtigo>
  )
}
export default SenaiTopicPage
