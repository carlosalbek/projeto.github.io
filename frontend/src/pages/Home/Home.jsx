import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home-container">
      <span className="top-inicio">INÍCIO</span>

      <h1 className="titulo">
        Portfólio Digital
        <br />
        do Estudante
      </h1>

      <p className="descricao">
        O registro oficial da sua trajetória no Ensino Médio: aprendizados acadêmicos, práticas profissionais,
        projetos, evidências e reflexões, tudo em um só lugar, sempre editável por você.
      </p>

      <div className="cards-wrapper">
        <Link to="/sesi" className="portfolio-card card-sesi">
          <div className="card-icon icon-sesi">🎓</div>
          <h3>Portfólio SESI</h3>
          <p>
            Formação geral em 7 seções: quem sou eu, fundamentos teóricos, participação em sala, projetos,
            reflexão crítica, conexões interdisciplinares e aprendizados para a vida.
          </p>
          <span className="card-link card-link-sesi">Acessar portfólio SESI →</span>
        </Link>

        <Link to="/senai" className="portfolio-card card-senai">
          <div className="card-icon icon-senai">🎓</div>
          <h3>Portfólio SENAI</h3>
          <p>
            Formação geral em 8 seções: projetos desenvolvidos, códigos produzidos, registros fotográficos, vídeos,
            relatórios técnicos, aprendizagens construídas, competências desenvolvidas, autoavaliação.
          </p>
          <span className="card-link card-link-senai">Acessar portfólio SENAI →</span>
        </Link>
      </div>
    </div>
  )
}
export default Home
