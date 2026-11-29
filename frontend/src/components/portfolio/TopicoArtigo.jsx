import { Link } from 'react-router-dom'
import Breadcrumbs from '../ui/Breadcrumbs'

function TopicoArtigo({ topico, etiqueta, cor, crumbs, anterior, proximo, children }) {
  return (
    <>
      <Breadcrumbs itens={crumbs} />
      <p className="sesi-eyebrow" style={{ '--cor': cor }}>{etiqueta}</p>
      <h1 className="sesi-h1">{topico.nome}</h1>
      <p className="sesi-lead">{topico.dica}</p>

      {children}

      <div className="sesi-pager">
        {anterior ? <Link to={anterior.to}>← {anterior.nome}</Link> : <span />}
        {proximo ? <Link to={proximo.to}>{proximo.nome} →</Link> : <span />}
      </div>
    </>
  )
}
export default TopicoArtigo
