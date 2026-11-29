import { conteudoSesi, quemSouEu } from './sesi'
import { senai } from './senai'
import { BIMESTRES } from '../data/sesi'
import { TOPICOS_SENAI } from '../data/senai'

export const temTexto = (t) => typeof t === 'string' && t.trim().length > 0

export const getMateria = (areaId) => conteudoSesi[areaId] ?? null
export const getQuemSouEu = () => quemSouEu
export const getFundamentos = (areaId, chave) => getMateria(areaId)?.fundamentosTeoricos?.[chave] ?? null
export const getParticipacao = (areaId, chave) => getMateria(areaId)?.participacaoEmSala?.[chave] ?? null
export const getReflexaoCritica = (areaId) => getMateria(areaId)?.reflexaoCritica ?? null
export const getConexoes = (areaId) => Object.values(getMateria(areaId)?.conexoesInterdisciplinares ?? {})
export const getAprendizados = (areaId) => getMateria(areaId)?.aprendizadosParaAVida ?? null

const bimestresComTexto = (areaId, getter, campos) =>
  BIMESTRES.filter((b) => campos.some((c) => temTexto(getter(areaId, b.chave)?.[c]))).length

export function secaoPreenchida(areaId, topicoTipo) {
  switch (topicoTipo) {
    case 'quemSouEu': return temTexto(quemSouEu)
    case 'fundamentos': return bimestresComTexto(areaId, getFundamentos, ['texto']) > 0
    case 'participacao': return bimestresComTexto(areaId, getParticipacao, ['registro', 'reflexao', 'autoavaliacao']) > 0
    case 'reflexaoCritica': return Object.values(getReflexaoCritica(areaId) ?? {}).some(temTexto)
    case 'conexoes': return getConexoes(areaId).some((c) => temTexto(c.texto))
    case 'aprendizados': return Object.values(getAprendizados(areaId) ?? {}).some(temTexto)
    default: return true
  }
}

export const getConteudoSenai = (topico) => senai[topico] ?? null
export const temConteudo = (c) => Boolean(c && (temTexto(c.texto) || c.itens?.length))
export const contarSenai = () => TOPICOS_SENAI.filter((t) => temConteudo(getConteudoSenai(t.id))).length
