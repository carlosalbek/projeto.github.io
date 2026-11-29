import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="nf">
      <h1>Página não encontrada</h1>
      <p>Esta seção ainda não está disponível.</p>
      <Link to="/">Voltar ao início</Link>
    </div>
  )
}

export default NotFound
