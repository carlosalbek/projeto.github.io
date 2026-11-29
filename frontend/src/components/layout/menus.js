import { AREAS } from '../../data/sesi'
import { COR_SENAI, TOPICOS_SENAI } from '../../data/senai'

export const menuSesi = {
  raiz: { to: '/sesi', label: 'Portfólio SESI' },
  titulo: 'Áreas de conhecimento',
  links: AREAS.map((a) => ({ to: `/sesi/${a.id}`, label: a.nome, cor: a.cor })),
}

export const menuSenai = {
  raiz: { to: '/senai', label: 'Portfólio SENAI' },
  titulo: 'Seções',
  links: TOPICOS_SENAI.map((t) => ({ to: `/senai/${t.id}`, label: t.nome, cor: COR_SENAI })),
}
