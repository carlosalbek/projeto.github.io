import { Link } from 'react-router-dom'

function TopicoItem({ area, bim, topico, numero, preenchido }) {
  return (
    <Link to={`/sesi/${area.id}/${bim}/${topico.id}`} className="sesi-topic" style={{ '--cor': area.cor }}>
      <span className="sesi-topic-n">{numero}</span>
      <span className="sesi-topic-txt">
        <strong>{topico.nome}</strong>
        <small>{topico.dica}</small>
      </span>
      {!preenchido && <span className="pf-soon">Em breve</span>}
      <span className="sesi-topic-go">›</span>
    </Link>
  )
}
export default TopicoItem
