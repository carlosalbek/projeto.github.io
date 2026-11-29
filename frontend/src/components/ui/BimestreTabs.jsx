import { BIMESTRES } from '../../data/sesi'

function BimestreTabs({ valor, onChange, cor, comTodos = false, contagem }) {
  const abas = comTodos ? [{ numero: 0, nome: 'Todos' }, ...BIMESTRES] : BIMESTRES
  return (
    <div className="sesi-tabs" role="tablist" aria-label="Bimestres">
      {abas.map((b) => (
        <button
          key={b.numero}
          type="button"
          role="tab"
          aria-selected={b.numero === valor}
          className={`sesi-tab ${b.numero === valor ? 'ativa' : ''}`}
          style={{ '--cor': cor }}
          onClick={() => onChange(b.numero)}
        >
          {b.nome}
          {contagem && <span className="sesi-tab-n">{contagem(b.numero)}</span>}
        </button>
      ))}
    </div>
  )
}
export default BimestreTabs
