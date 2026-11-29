import { AREAS, TOPICOS } from '../../data/sesi'
import { COR_SENAI, TOPICOS_SENAI } from '../../data/senai'

export const menuSesi = {
  raiz: { to: '/sesi', label: 'Portfólio SESI' },
  titulo: 'Áreas de conhecimento',
  links: AREAS.map((a) => ({ to: `/sesi/${a.id}`, label: a.nome, cor: a.cor })),
  secoes: (areaId) => {
    const area = AREAS.find((a) => a.id === areaId)
    if (!area) return null
    return {
      titulo: area.nome,
      links: TOPICOS.map((t) => ({ to: `/sesi/${area.id}/${t.id}`, label: t.nome })),
    }
  },
}

export const menuSenai = {
  raiz: { to: '/senai', label: 'Portfólio SENAI' },
  titulo: 'Seções',
  links: TOPICOS_SENAI.map((t) => ({ to: `/senai/${t.id}`, label: t.nome, cor: COR_SENAI })),
}
