import { Link } from 'react-router-dom'
import Breadcrumbs from '../sesi/Breadcrumbs'
import { temConteudo } from '../../content'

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

// Página de um tópico em formato de portfólio (somente leitura; o conteúdo vem de src/content).
function TopicoArtigo({ topico, conteudo, etiqueta, cor, crumbs, anterior, proximo }) {
  const paragrafos = (conteudo?.texto || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)

  return (
    <>
      <Breadcrumbs itens={crumbs} />
      <p className="sesi-eyebrow" style={{ '--cor': cor }}>{etiqueta}</p>
      <h1 className="sesi-h1">{topico.nome}</h1>
      <p className="sesi-lead">{topico.dica}</p>

      {temConteudo(conteudo) ? (
        <>
          {paragrafos.length > 0 && (
            <div className="pf-texto">{paragrafos.map((p, i) => <p key={i}>{p}</p>)}</div>
          )}
          {conteudo.tags?.length > 0 && (
            <ul className="pf-tags">{conteudo.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          )}
          {conteudo.itens?.length > 0 && (
            <>
              <h2 className="pf-h2">Evidências</h2>
              <div className="pf-itens">{conteudo.itens.map((it, i) => <Item key={i} item={it} />)}</div>
            </>
          )}
        </>
      ) : (
        <p className="sesi-vazio">Em breve.</p>
      )}

      <div className="sesi-pager">
        {anterior ? <Link to={anterior.to}>← {anterior.nome}</Link> : <span />}
        {proximo ? <Link to={proximo.to}>{proximo.nome} →</Link> : <span />}
      </div>
    </>
  )
}
export default TopicoArtigo
