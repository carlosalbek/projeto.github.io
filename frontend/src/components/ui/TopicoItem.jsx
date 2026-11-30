import { Link } from 'react-router-dom'

function TopicoItem({ to, cor, topico, numero, preenchido }) {
  return (
    <Link to={to} className="sesi-topic" style={{ '--cor': cor }}>
      <span className="sesi-topic-n">{numero}</span>
      <span className="sesi-topic-txt">
        <strong>{topico.nome}</strong>
        <small>{topico.dica}</small>
      </span>
      {!preenchido && <span className="pf-soon">hELLO WORLD</span>}
      <span className="sesi-topic-go">›</span>
    </Link>
  )
}
export default TopicoItem
