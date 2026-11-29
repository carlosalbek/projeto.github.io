import Texto from '../portfolio/Texto'
import { getConexoes } from '../../content'

function SecaoConexoes({ area }) {
  const conexoes = getConexoes(area.id)
  return (
    <div className="pf-blocos">
      {conexoes.length === 0 && <p className="sesi-vazio">Campo preparado para preenchimento.</p>}
      {conexoes.map((c, i) => (
        <article key={i} className="pf-bloco" style={{ '--cor': area.cor }}>
          {c.titulo && <h2 className="pf-h2 pf-h2-first">{c.titulo}</h2>}
          <Texto>{c.texto}</Texto>
        </article>
      ))}
    </div>
  )
}
export default SecaoConexoes
