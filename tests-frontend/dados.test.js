import { describe, it, expect } from 'vitest'
import { AREAS, BIMESTRES, TOPICOS, getArea, getTopico, getBimestre } from '../frontend/src/data/sesi.js'

describe('dados do portfólio', () => {
  it('define quatro áreas com identificadores únicos', () => {
    expect(AREAS).toHaveLength(4)
    expect(new Set(AREAS.map((a) => a.id)).size).toBe(4)
  })
  it('define os quatro bimestres em ordem', () => {
    expect(BIMESTRES.map((b) => b.numero)).toEqual([1, 2, 3, 4])
  })
  it('permite localizar áreas, tópicos e bimestres existentes', () => {
    expect(getArea('matematica').nome).toBe('Matemática')
    expect(getTopico('projetos-e-trabalhos').tipo).toBe('projetos')
    expect(getBimestre('3').nome).toBe('3º bimestre')
    expect(TOPICOS.length).toBeGreaterThan(0)
  })
  it('retorna undefined para identificadores desconhecidos', () => {
    expect(getArea('nao-existe')).toBeUndefined()
    expect(getTopico('nao-existe')).toBeUndefined()
    expect(getBimestre(5)).toBeUndefined()
  })
})
