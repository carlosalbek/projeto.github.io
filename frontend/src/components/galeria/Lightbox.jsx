
import { useEffect } from 'react'
import { getBimestre } from '../../data/sesi'

function Lightbox({ fotos, indice, onFechar, onMudar }) {
  const foto = fotos[indice]

  useEffect(() => {
    const aoTeclar = (e) => {
      if (e.key === 'Escape') onFechar()
      if (e.key === 'ArrowLeft' && indice > 0) onMudar(indice - 1)
      if (e.key === 'ArrowRight' && indice < fotos.length - 1) onMudar(indice + 1)
    }

    window.addEventListener('keydown', aoTeclar)

    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', aoTeclar)
      document.body.style.overflow = overflow
    }
  }, [indice, fotos.length, onFechar, onMudar])

  if (!foto) return null

  return (
    <div
      className="gal-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Fotografia ampliada"
      onClick={onFechar}
    >
      <button
        type="button"
        className="gal-lb-fechar"
        onClick={(e) => {
          e.stopPropagation()
          onFechar()
        }}
        aria-label="Fechar"
      >
        ✕
      </button>

      {indice > 0 && (
        <button
          type="button"
          className="gal-lb-nav gal-lb-prev"
          aria-label="Foto anterior"
          onClick={(e) => {
            e.stopPropagation()
            onMudar(indice - 1)
          }}
        >
          ‹
        </button>
      )}

      <figure
        className="gal-lb-fig"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={foto.url}
          alt={foto.titulo || 'Fotografia da atividade'}
        />

        <figcaption>
          <strong>{foto.titulo || 'Sem título'}</strong>

          <span className="gal-lb-meta">
            {getBimestre(foto.bimestre)?.nome} · {indice + 1} de {fotos.length}
          </span>

          {foto.descricao && <p>{foto.descricao}</p>}
        </figcaption>
      </figure>

      {indice < fotos.length - 1 && (
        <button
          type="button"
          className="gal-lb-nav gal-lb-next"
          aria-label="Próxima foto"
          onClick={(e) => {
            e.stopPropagation()
            onMudar(indice + 1)
          }}
        >
          ›
        </button>
      )}
    </div>
  )
}

export default Lightbox
