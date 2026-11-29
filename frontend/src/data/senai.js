export const COR_SENAI = '#22d3ee'

export const TOPICOS_SENAI = [
  { id: 'projetos-desenvolvidos', nome: 'Projetos desenvolvidos', dica: 'Projetos criados ao longo do curso' },
  { id: 'codigos-produzidos', nome: 'Códigos produzidos', dica: 'Programas e códigos desenvolvidos' },
  { id: 'registros-fotograficos', nome: 'Registros fotográficos', dica: 'Fotografias das atividades' },
  { id: 'videos', nome: 'Vídeos', dica: 'Vídeos e demonstrações' },
  { id: 'relatorios-tecnicos', nome: 'Relatórios técnicos', dica: 'Relatórios das práticas realizadas' },
  { id: 'aprendizagens-construidas', nome: 'Aprendizagens construídas', dica: 'O que foi aprendido' },
  { id: 'competencias-desenvolvidas', nome: 'Competências desenvolvidas', dica: 'Competências técnicas e socioemocionais' },
  { id: 'autoavaliacao', nome: 'Autoavaliação', dica: 'Reflexão sobre o próprio desempenho' },
]

export const getTopicoSenai = (id) => TOPICOS_SENAI.find((t) => t.id === id)
