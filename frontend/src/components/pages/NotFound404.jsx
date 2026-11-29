import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div style={{ padding: '80px 10%', fontFamily: 'Segoe UI, sans-serif', color: '#0f172a', background: '#f8fafc', minHeight: '100vh', boxSizing: 'border-box' }}>
      <h1>Página não encontrada</h1>
      <p>Esta seção ainda não está disponível.</p>
      <Link to="/" style={{ color: '#2563eb' }}>Voltar ao início</Link>
    </div>
  )
}

export default NotFound
