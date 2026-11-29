import { useRef, useState } from 'react'
import { BIMESTRES, getBimestre } from '../../data/sesi'

function FotoCard({ foto, ocupado, onAmpliar, onSalvar, onSubstituir, onExcluir }) {
  const [editando, setEditando] = useState(false)
  const [confirmando, setConfirmando] = useState(false)
  const [rascunho, setRascunho] = useState({ titulo: '', descricao: '', bimestre: 1 })
  const inputTroca = useRef(null)

  const abrirEdicao = () => {
    setRascunho({ titulo: foto.titulo, descricao: foto.descricao, bimestre: foto.bimestre })
    setEditando(true)
  }
  const salvar = async (e) => {
    e.preventDefault()
    if (await onSalvar(foto.id, { ...rascunho, bimestre: Number(rascunho.bimestre) })) setEditando(false)
  }
  const trocar = (e) => {
    const arquivo = e.target.files?.[0]
    e.target.value = ''
    if (arquivo) onSubstituir(foto.id, arquivo)
  }

  return (
    <article className="gal-card">
      <button type="button" className="gal-card-img" onClick={onAmpliar} aria-label={`Ampliar: ${foto.titulo || 'fotografia'}`}>
        <img src={foto.url} alt={foto.titulo || 'Fotografia da atividade'} loading="lazy" />
        <span className="gal-badge">{getBimestre(foto.bimestre)?.nome}</span>
      </button>

      {editando ? (
        <form className="gal-card-corpo gal-form-edicao" onSubmit={salvar}>
          <label>Título
            <input type="text" value={rascunho.titulo} maxLength={120}
              onChange={(e) => setRascunho({ ...rascunho, titulo: e.target.value })} />
          </label>
          <label>Descrição
            <textarea rows={3} value={rascunho.descricao} maxLength={2000}
              onChange={(e) => setRascunho({ ...rascunho, descricao: e.target.value })} />
          </label>
          <label>Bimestre
            <select value={rascunho.bimestre} onChange={(e) => setRascunho({ ...rascunho, bimestre: e.target.value })}>
              {BIMESTRES.map((b) => <option key={b.numero} value={b.numero}>{b.nome}</option>)}
            </select>
          </label>
          <div className="gal-acoes">
            <button type="submit" className="btn btn-primario" disabled={ocupado}>Salvar</button>
            <button type="button" className="btn" onClick={() => setEditando(false)}>Cancelar</button>
          </div>
        </form>
      ) : (
        <div className="gal-card-corpo">
          <h3>{foto.titulo || 'Sem título'}</h3>
          {foto.descricao && <p>{foto.descricao}</p>}
          {confirmando ? (
            <div className="gal-acoes gal-confirmar" role="alert">
              <span>Excluir esta fotografia?</span>
              <button type="button" className="btn btn-perigo" disabled={ocupado} onClick={() => onExcluir(foto.id)}>Sim, excluir</button>
              <button type="button" className="btn" onClick={() => setConfirmando(false)}>Não</button>
            </div>
          ) : (
            <div className="gal-acoes">
              <button type="button" className="btn" onClick={abrirEdicao}>Editar</button>
              <button type="button" className="btn" disabled={ocupado} onClick={() => inputTroca.current?.click()}>Substituir imagem</button>
              <button type="button" className="btn btn-perigo-suave" onClick={() => setConfirmando(true)}>Excluir</button>
            </div>
          )}
          <input ref={inputTroca} type="file" accept="image/*" hidden onChange={trocar} aria-label="Escolher nova imagem" />
        </div>
      )}
    </article>
  )
}
export default FotoCard
