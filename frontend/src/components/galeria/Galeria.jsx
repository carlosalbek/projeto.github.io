import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import BimestreTabs from '../ui/BimestreTabs'
import FotoCard from './FotoCard'
import Lightbox from './Lightbox'
import { BIMESTRES } from '../../data/sesi'
import { atualizarFoto, enviarFoto, excluirFoto, listarFotos, prepararImagem } from '../../services/api'
import '../../styles/galeria.css'

function Galeria({ area }) {
  const materia = area.id
  const [fotos, setFotos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [aviso, setAviso] = useState(null)
  const [filtro, setFiltro] = useState(0)
  const [ampliada, setAmpliada] = useState(null)
  const [ocupado, setOcupado] = useState(false)

  const [pendentes, setPendentes] = useState([])
  const [form, setForm] = useState({ bimestre: 1, titulo: '', descricao: '' })
  const [arrastando, setArrastando] = useState(false)
  const inputRef = useRef(null)

  const carregar = useCallback(async () => {
    try {
      setFotos(await listarFotos(materia))
      setAviso(null)
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message })
    } finally {
      setCarregando(false)
    }
  }, [materia])

  useEffect(() => { carregar() }, [carregar])

  const adicionarArquivos = useCallback((lista) => {
    const imagens = Array.from(lista).filter((f) => f.type.startsWith('image/'))
    if (imagens.length < Array.from(lista).length) setAviso({ tipo: 'erro', texto: 'Alguns arquivos foram ignorados: só imagens são aceitas.' })
    setPendentes((atual) => [
      ...atual,
      ...imagens.map((arquivo) => ({ chave: `${arquivo.name}-${arquivo.size}-${Math.random()}`, arquivo, preview: URL.createObjectURL(arquivo) })),
    ])
  }, [])

  useEffect(() => {
    const aoColar = (e) => {
      const arquivos = Array.from(e.clipboardData?.files ?? [])
      if (arquivos.some((f) => f.type.startsWith('image/'))) { e.preventDefault(); adicionarArquivos(arquivos) }
    }
    window.addEventListener('paste', aoColar)
    return () => window.removeEventListener('paste', aoColar)
  }, [adicionarArquivos])

  const removerPendente = (chave) => setPendentes((atual) => {
    const item = atual.find((p) => p.chave === chave)
    if (item) URL.revokeObjectURL(item.preview)
    return atual.filter((p) => p.chave !== chave)
  })

  const salvarPendentes = async (e) => {
    e.preventDefault()
    if (!pendentes.length) return setAviso({ tipo: 'erro', texto: 'Escolha pelo menos uma fotografia.' })
    setOcupado(true)
    setAviso(null)
    let enviadas = 0
    const falhas = []
    for (const p of pendentes) {
      try {
        const imagem = await prepararImagem(p.arquivo)
        await enviarFoto({ materia, bimestre: Number(form.bimestre), titulo: form.titulo, descricao: form.descricao, imagem })
        enviadas += 1
        removerPendente(p.chave)
      } catch (err) {
        falhas.push(`${p.arquivo.name}: ${err.message}`)
      }
    }
    await carregar()
    setOcupado(false)
    if (enviadas && !falhas.length) setForm((f) => ({ ...f, titulo: '', descricao: '' }))
    setAviso(falhas.length
      ? { tipo: 'erro', texto: `${enviadas} salva(s). Falhou: ${falhas.join(' | ')}` }
      : { tipo: 'ok', texto: `${enviadas} fotografia(s) salva(s).` })
  }

  const executar = async (acao, mensagemOk) => {
    setOcupado(true)
    try {
      await acao()
      await carregar()
      setAviso({ tipo: 'ok', texto: mensagemOk })
      return true
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message })
      return false
    } finally {
      setOcupado(false)
    }
  }
  const salvarCampos = (id, campos) => executar(() => atualizarFoto(id, campos), 'Alterações salvas.')
  const substituir = (id, arquivo) => executar(async () => atualizarFoto(id, { imagem: await prepararImagem(arquivo) }), 'Imagem substituída.')
  const excluir = (id) => executar(() => excluirFoto(id), 'Fotografia excluída.')

  const visiveis = useMemo(() => (filtro ? fotos.filter((f) => f.bimestre === filtro) : fotos), [fotos, filtro])
  const grupos = filtro
    ? [{ bim: BIMESTRES[filtro - 1], itens: visiveis }]
    : BIMESTRES.map((b) => ({ bim: b, itens: visiveis.filter((f) => f.bimestre === b.numero) })).filter((g) => g.itens.length)
  const contagem = (n) => (n ? fotos.filter((f) => f.bimestre === n).length : fotos.length)
  const fecharLightbox = useCallback(() => setAmpliada(null), [])

  return (
    <div className="gal" style={{ '--cor': area.cor }}>
      <form className="gal-envio" onSubmit={salvarPendentes}>
        <h2 className="pf-h2 pf-h2-first">Adicionar fotografias</h2>

        <div
          className={`gal-drop ${arrastando ? 'sobre' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inputRef.current?.click() } }}
          onDragOver={(e) => { e.preventDefault(); setArrastando(true) }}
          onDragLeave={() => setArrastando(false)}
          onDrop={(e) => { e.preventDefault(); setArrastando(false); adicionarArquivos(e.dataTransfer.files) }}
        >
          <strong>Clique para escolher fotos</strong>
          <span>ou arraste e solte aqui · ou cole com Ctrl+V</span>
          <input ref={inputRef} type="file" accept="image/*" multiple hidden aria-label="Selecionar fotografias"
            onChange={(e) => { adicionarArquivos(e.target.files); e.target.value = '' }} />
        </div>

        {pendentes.length > 0 && (
          <ul className="gal-previas" aria-label="Fotografias selecionadas">
            {pendentes.map((p) => (
              <li key={p.chave}>
                <img src={p.preview} alt="" />
                <button type="button" aria-label={`Remover ${p.arquivo.name}`} onClick={() => removerPendente(p.chave)}>✕</button>
              </li>
            ))}
          </ul>
        )}

        <div className="gal-campos">
          <label>Bimestre
            <select value={form.bimestre} onChange={(e) => setForm({ ...form, bimestre: e.target.value })}>
              {BIMESTRES.map((b) => <option key={b.numero} value={b.numero}>{b.nome}</option>)}
            </select>
          </label>
          <label className="gal-campo-titulo">Título da atividade
            <input type="text" value={form.titulo} maxLength={120} placeholder="Ex.: nome da atividade"
              onChange={(e) => setForm({ ...form, titulo: e.target.value })} />
          </label>
          <label className="gal-campo-desc">Descrição
            <textarea rows={3} value={form.descricao} maxLength={2000} placeholder="Conte o que foi feito nesta atividade"
              onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
          </label>
        </div>
        <p className="gal-nota">O título e a descrição valem para todas as fotos selecionadas. Depois você pode editar cada uma separadamente.</p>

        <button type="submit" className="btn btn-primario" disabled={ocupado || !pendentes.length}>
          {ocupado ? 'Salvando…' : pendentes.length ? `Salvar ${pendentes.length} fotografia${pendentes.length === 1 ? '' : 's'}` : 'Salvar fotografias'}
        </button>
      </form>

      {aviso && <p className={`gal-aviso gal-aviso-${aviso.tipo}`} role={aviso.tipo === 'erro' ? 'alert' : 'status'}>{aviso.texto}</p>}

      <h2 className="pf-h2">Galeria</h2>
      <BimestreTabs valor={filtro} onChange={setFiltro} cor={area.cor} comTodos contagem={contagem} />

      {carregando ? (
        <p className="sesi-vazio">Carregando…</p>
      ) : visiveis.length === 0 ? (
        <p className="sesi-vazio">Nenhuma fotografia {filtro ? `no ${BIMESTRES[filtro - 1].nome}` : 'adicionada'} ainda. Use o campo acima para registrar suas atividades.</p>
      ) : (
        grupos.map((g) => (
          <section key={g.bim.numero} className="gal-grupo">
            {!filtro && <h3 className="gal-grupo-titulo">{g.bim.nome} <small>{g.bim.periodo}</small></h3>}
            <div className="gal-grid">
              {g.itens.map((foto) => (
                <FotoCard
                  key={foto.id}
                  foto={foto}
                  ocupado={ocupado}
                  onAmpliar={() => setAmpliada(visiveis.findIndex((v) => v.id === foto.id))}
                  onSalvar={salvarCampos}
                  onSubstituir={substituir}
                  onExcluir={excluir}
                />
              ))}
            </div>
          </section>
        ))
      )}

      {ampliada !== null && <Lightbox fotos={visiveis} indice={ampliada} onFechar={fecharLightbox} onMudar={setAmpliada} />}
    </div>
  )
}
export default Galeria
