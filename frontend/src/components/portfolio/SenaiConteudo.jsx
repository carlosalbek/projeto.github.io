
import { temConteudo } from '../../content'
import Texto from './Texto'

const ytId = (u = '') =>
  (u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/) || [])[1]

const isMp4 = (u = '') => /\.mp4(?:$|[?#])/i.test(u)

function Item({ item }) {
  const yt = ytId(item.video)
  const mp4 = item.video && isMp4(item.video)

  return (
    <article className="pf-item">

      {/* IMAGEM */}
      {item.imagem && (
        <img
          className="pf-item-img"
          src={item.imagem}
          alt={item.titulo || ''}
          loading="lazy"
        />
      )}

      {/* VÍDEO MP4 */}
      {mp4 && (
        <video
          key={item.video}
          className="pf-item-video"
          src={item.video}
          controls
          preload="auto"
          playsInline
          controlsList="nodownload"
        >
          Seu navegador não suporta a reprodução deste vídeo.
        </video>
      )}

      {/* VÍDEO YOUTUBE */}
      {!mp4 && yt && (
        <iframe
          className="pf-item-video"
          src={`https://www.youtube.com/embed/${yt}`}
          title={item.titulo || 'Vídeo'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      )}

      {/* DOCUMENTO PDF */}
      {item.pdf && (
        <div className="pf-item-pdf">
          <iframe
            className="pf-pdf-preview"
            src={item.pdf}
            title={item.titulo || 'Relatório técnico'}
          />

          <div className="pf-pdf-acoes">
            <a
              href={item.pdf}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir PDF
            </a>

            <a
              href={item.pdf}
              download
            >
              Baixar PDF
            </a>
          </div>
        </div>
      )}

      {/* INFORMAÇÕES */}
      <div className="pf-item-body">
        {item.titulo && <h3>{item.titulo}</h3>}

        {item.descricao && <p>{item.descricao}</p>}

        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Abrir ↗
          </a>
        )}
      </div>

    </article>
  )
}

function SenaiConteudo({ conteudo }) {
  if (!temConteudo(conteudo)) {
    return <p className="sesi-vazio">Em breve.</p>
  }

  return (
    <>
      {conteudo.texto && (
        <Texto>{conteudo.texto}</Texto>
      )}

      {conteudo.tags?.length > 0 && (
        <ul className="pf-tags">
          {conteudo.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}

      {conteudo.itens?.length > 0 && (
        <>
          <h2 className="pf-h2">Evidências</h2>

          <div className="pf-itens">
            {conteudo.itens.map((it, i) => (
              <Item key={i} item={it} />
            ))}
          </div>
        </>
      )}
    </>
  )
}

export default SenaiConteudo
