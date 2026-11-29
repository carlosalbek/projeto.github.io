import { useState } from 'react'
import BimestreTabs from '../ui/BimestreTabs'
import Texto from '../portfolio/Texto'
import { BIMESTRES, getBimestre } from '../../data/sesi'
import { getFundamentos } from '../../content'

function SecaoFundamentos({ area }) {
  const [bim, setBim] = useState(1)
  const info = getBimestre(bim)
  const dados = getFundamentos(area.id, info.chave)

  return (
    <>
      <BimestreTabs valor={bim} onChange={setBim} cor={area.cor} />
      <article className="pf-bloco" style={{ '--cor': area.cor }}>
        <p className="pf-periodo">{info.nome} — {info.periodo}</p>
        {dados?.conteudos?.length > 0 && (
          <>
            <h2 className="pf-h2 pf-h2-first">Conteúdos</h2>
            <ul className="pf-chips">{dados.conteudos.map((c) => <li key={c}>{c}</li>)}</ul>
          </>
        )}
        <h2 className="pf-h2">Explicação</h2>
        <Texto>{dados?.texto}</Texto>
      </article>
      <p className="pf-dica">{BIMESTRES.length} bimestres — use as abas acima para navegar entre eles.</p>
    </>
  )
}
export default SecaoFundamentos
