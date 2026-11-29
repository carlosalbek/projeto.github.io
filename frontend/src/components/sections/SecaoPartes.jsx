import Texto from '../portfolio/Texto'
import { SUBSECOES } from '../../data/sesi'

function SecaoPartes({ grupo, dados, area }) {
  return (
    <div className="pf-blocos">
      {SUBSECOES[grupo].map((s) => (
        <article key={s.chave} className="pf-bloco" style={{ '--cor': area.cor }}>
          <h2 className="pf-h2 pf-h2-first">{s.nome}</h2>
          <Texto>{dados?.[s.chave]}</Texto>
        </article>
      ))}
    </div>
  )
}
export default SecaoPartes
