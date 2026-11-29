import { useState } from 'react'
import BimestreTabs from '../ui/BimestreTabs'
import Texto from '../portfolio/Texto'
import { SUBSECOES, getBimestre } from '../../data/sesi'
import { getParticipacao } from '../../content'

function SecaoParticipacao({ area }) {
  const [bim, setBim] = useState(1)
  const info = getBimestre(bim)
  const dados = getParticipacao(area.id, info.chave)

  return (
    <>
      <BimestreTabs valor={bim} onChange={setBim} cor={area.cor} />
      <p className="pf-periodo">{info.nome} — {info.periodo}</p>
      <div className="pf-blocos">
        {SUBSECOES.participacao.map((s) => (
          <article key={s.chave} className={`pf-bloco pf-bloco-${s.chave}`} style={{ '--cor': area.cor }}>
            <h2 className="pf-h2 pf-h2-first">{s.nome}</h2>
            <Texto>{dados?.[s.chave]}</Texto>
          </article>
        ))}
      </div>
    </>
  )
}
export default SecaoParticipacao
