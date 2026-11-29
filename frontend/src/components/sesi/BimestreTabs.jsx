import { Link } from 'react-router-dom'
import { BIMESTRES } from '../../data/sesi'

function BimestreTabs({ area, atual }) {
  return (
    <div className="sesi-tabs" role="tablist" aria-label="Bimestres">
      {BIMESTRES.map((b) => (
        <Link
          key={b}
          role="tab"
          aria-selected={b === atual}
          to={`/sesi/${area.id}/${b}`}
          className={`sesi-tab ${b === atual ? 'ativa' : ''}`}
          style={{ '--cor': area.cor }}
        >
          {b}º bimestre
        </Link>
      ))}
    </div>
  )
}
export default BimestreTabs
