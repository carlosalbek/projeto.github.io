import { temTexto } from '../../content'

function Texto({ children, vazio = 'Campo preparado para preenchimento.' }) {
  if (!temTexto(children)) return <p className="sesi-vazio">{vazio}</p>
  const paragrafos = children.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  return <div className="pf-texto">{paragrafos.map((p, i) => <p key={i}>{p}</p>)}</div>
}
export default Texto
