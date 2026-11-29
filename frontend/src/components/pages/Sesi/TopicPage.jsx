import { useParams } from 'react-router-dom'
import TopicoArtigo from '../../components/portfolio/TopicoArtigo'
import { getConteudoSesi } from '../../content'
import { TOPICOS, getArea, getTopico, isBimestre } from '../../data/sesi'
import NotFound from '../NotFound'

// /sesi/:areaId/:bimestre/:topicoId
function TopicPage() {
  const { areaId, bimestre, topicoId } = useParams()
  const area = getArea(areaId)
  const topico = getTopico(topicoId)
  if (!area || !topico || !isBimestre(bimestre)) return <NotFound />

  const bim = Number(bimestre)
  const idx = TOPICOS.findIndex((t) => t.id === topico.id)
  const vizinho = (t) => t && { nome: t.nome, to: `/sesi/${area.id}/${bim}/${t.id}` }

  return (
    <TopicoArtigo
      topico={topico}
      conteudo={getConteudoSesi(area.id, bim, topico.id)}
      cor={area.cor}
      etiqueta={`${area.nome} · ${bim}º bimestre`}
      crumbs={[
        { label: 'Início', to: '/' },
        { label: 'Portfólio SESI', to: '/sesi' },
        { label: area.nome, to: `/sesi/${area.id}/${bim}` },
        { label: `${bim}º bimestre`, to: `/sesi/${area.id}/${bim}` },
        { label: topico.nome },
      ]}
      anterior={vizinho(TOPICOS[idx - 1])}
      proximo={vizinho(TOPICOS[idx + 1])}
    />
  )
}
export default TopicPage
