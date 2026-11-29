import { Link } from 'react-router-dom'
import { BIMESTRES, TOPICOS } from '../../data/sesi'

function AreaCard({ area }) {
  return (
    <Link to={`/sesi/${area.id}`} className="sesi-card" style={{ '--cor': area.cor, '--fundo': area.fundo }}>
      <span className="sesi-card-icon" aria-hidden="true">{area.icone}</span>
      <h2>{area.nome}</h2>
      <p>{area.descricao}</p>
      <span className="sesi-card-meta">{TOPICOS.length} seções · {BIMESTRES.length} bimestres →</span>
    </Link>
  )
}
export default AreaCard
