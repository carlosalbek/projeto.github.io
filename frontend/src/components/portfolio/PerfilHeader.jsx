import { perfil } from '../../content/perfil'

function PerfilHeader({ cor }) {
  const { nome, curso, escola, cidade, bio, contatos } = perfil
  const links = [
    contatos.email && { label: 'E-mail', href: `mailto:${contatos.email}` },
    contatos.linkedin && { label: 'LinkedIn', href: contatos.linkedin },
    contatos.github && { label: 'GitHub', href: contatos.github },
  ].filter(Boolean)

  return (
    <section className="pf-perfil" style={{ '--cor': cor }}>
      <div className="pf-avatar" aria-hidden="true">{nome.trim().charAt(0).toUpperCase()}</div>
      <div>
        <h2>{nome}</h2>
        <p className="pf-perfil-meta">{[curso, escola, cidade].filter(Boolean).join(' · ')}</p>
        {bio && <p className="pf-perfil-bio">{bio}</p>}
        {links.length > 0 && (
          <p className="pf-perfil-links">
            {links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>)}
          </p>
        )}
      </div>
    </section>
  )
}
export default PerfilHeader
