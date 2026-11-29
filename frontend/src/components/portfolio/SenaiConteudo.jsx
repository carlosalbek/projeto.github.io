import { temConteudo } from '../../content'
import Texto from './Texto'

const ytId = (u = '') => (u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/) || [])[1]

function Item({ item }) {
  const yt = ytId(item.video)
  return (
    <article className="pf-item">
      {item.imagem && <img className="pf-item-img" src={item.imagem} alt={item.titulo || ''} loading="lazy" />}
      {yt && (
        <iframe
          className="pf-item-video"
          src={`https://www.youtube.com/embed/${yt}`}
          title={item.titulo || 'Vídeo'}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      )}
      <div className="pf-item-body">
        {item.titulo && <h3>{item.titulo}</h3>}
        {item.descricao && <p>{item.descricao}</p>}
        {item.link && <a href={item.link} target="_blank" rel="noopener noreferrer">Abrir ↗</a>}
      </div>
    </article>
  )
}

function SenaiConteudo({ conteudo }) {
  if (!temConteudo(conteudo)) return <p className="sesi-vazio">Em breve.</p>
  return (
    <>
      <Texto>{conteudo.texto}</Texto>
      {conteudo.tags?.length > 0 && <ul className="pf-tags">{conteudo.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
      {conteudo.itens?.length > 0 && (
        <>
          <h2 className="pf-h2">Evidências</h2>
          <div className="pf-itens">{conteudo.itens.map((it, i) => <Item key={i} item={it} />)}</div>
        </>
      )}
    </>
  )
}
export default SenaiConteudo
