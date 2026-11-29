import { sesi } from './sesi'
import { senai } from './senai'
import { TOPICOS } from '../data/sesi'
import { TOPICOS_SENAI } from '../data/senai'

const preenchido = (c) => Boolean(c && ((c.texto && c.texto.trim()) || (c.itens && c.itens.length)))

export const getConteudoSesi = (area, bim, topico) => sesi[area]?.[bim]?.[topico] ?? null
export const getConteudoSenai = (topico) => senai[topico] ?? null

export const contarSesi = (area, bim) => TOPICOS.filter((t) => preenchido(getConteudoSesi(area, bim, t.id))).length
export const contarSenai = () => TOPICOS_SENAI.filter((t) => preenchido(getConteudoSenai(t.id))).length
export const temConteudo = preenchido
