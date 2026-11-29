import { Link } from 'react-router-dom'
import Breadcrumbs from '../../components/sesi/Breadcrumbs'
import PerfilHeader from '../../components/portfolio/PerfilHeader'
import { contarSenai, getConteudoSenai, temConteudo } from '../../content'
import { COR_SENAI, TOPICOS_SENAI } from '../../data/senai'

function SenaiHome() {
  return (
    <>
      <Breadcrumbs itens={[{ label: 'Início', to: '/' }, { label: 'Portfólio SENAI' }]} />
      <PerfilHeader cor={COR_SENAI} />
      <h1 className="sesi-h1" style={{ '--cor': COR_SENAI }}>
        <span className="sesi-h1-mark" />
        Portfólio SENAI
      </h1>
      <p className="sesi-lead">{contarSenai()} de {TOPICOS_SENAI.length} seções com conteúdo.</p>
      <ul className="sesi-topics">
        {TOPICOS_SENAI.map((t, i) => (
          <li key={t.id}>
            <Link to={`/senai/${t.id}`} className="sesi-topic" style={{ '--cor': COR_SENAI }}>
              <span className="sesi-topic-n">{i + 1}</span>
              <span className="sesi-topic-txt"><strong>{t.nome}</strong><small>{t.dica}</small></span>
              {!temConteudo(getConteudoSenai(t.id)) && <span className="pf-soon">Em breve</span>}
              <span className="sesi-topic-go">›</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
export default SenaiHome
