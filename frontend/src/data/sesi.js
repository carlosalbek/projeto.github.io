export const AREAS = [
  {
    id: 'matematica',
    nome: 'Matemática',
    descricao: 'Registros, projetos e reflexões na disciplina de Matemática',
    cor: '#60a5fa',
    fundo: 'rgba(96, 165, 250, 0.14)',
    icone: '∑',
  },
  {
    id: 'ciencias-da-natureza',
    nome: 'Ciências da Natureza',
    descricao: 'Registros, projetos e reflexões na disciplina de Ciências da Natureza',
    cor: '#34d399',
    fundo: 'rgba(52, 211, 153, 0.14)',
    icone: '⚗',
  },
  {
    id: 'ciencias-humanas',
    nome: 'Ciências Humanas',
    descricao: 'Registros, projetos e reflexões na disciplina de Ciências Humanas',
    cor: '#fbbf24',
    fundo: 'rgba(251, 191, 36, 0.14)',
    icone: '⌂',
  },
  {
    id: 'linguagens',
    nome: 'Linguagens',
    descricao: 'Registros, projetos e reflexões na disciplina de Linguagens',
    cor: '#a78bfa',
    fundo: 'rgba(167, 139, 250, 0.14)',
    icone: '✎',
  },
]

export const BIMESTRES = [
  { numero: 1, chave: 'primeiroBimestre', nome: '1º bimestre', periodo: 'Janeiro, fevereiro e março' },
  { numero: 2, chave: 'segundoBimestre', nome: '2º bimestre', periodo: 'Abril, maio e junho' },
  { numero: 3, chave: 'terceiroBimestre', nome: '3º bimestre', periodo: 'Julho, agosto e setembro' },
  { numero: 4, chave: 'quartoBimestre', nome: '4º bimestre', periodo: 'Outubro, novembro e dezembro' },
]

export const TOPICOS = [
  { id: 'quem-sou-eu', nome: 'Quem sou eu', dica: 'Apresentação pessoal (igual em todas as matérias)', tipo: 'quemSouEu' },
  { id: 'fundamentos-teoricos', nome: 'Fundamentos Teóricos', dica: 'Conteúdos estudados em cada bimestre', tipo: 'fundamentos' },
  { id: 'participacao-em-sala', nome: 'Participação em Sala de Aula', dica: 'Registro de atividades, reflexão prática e autoavaliação por bimestre', tipo: 'participacao' },
  { id: 'projetos-e-trabalhos', nome: 'Projetos e Trabalhos', dica: 'Galeria de fotografias das atividades, organizada por bimestre', tipo: 'projetos' },
  { id: 'reflexao-critica', nome: 'Reflexão Crítica', dica: 'Aprendizado acadêmico, aplicação prática e melhorias necessárias', tipo: 'reflexaoCritica' },
  { id: 'conexoes-interdisciplinares', nome: 'Conexões Interdisciplinares', dica: 'Relações com outras áreas do conhecimento', tipo: 'conexoes' },
  { id: 'aprendizados-para-a-vida', nome: 'Aprendizados da Escola para a Vida', dica: 'Reflexão sobre experiências, aplicação dos conhecimentos e direcionamentos', tipo: 'aprendizados' },
]

export const getArea = (id) => AREAS.find((a) => a.id === id)
export const getTopico = (id) => TOPICOS.find((t) => t.id === id)
export const getBimestre = (numero) => BIMESTRES.find((b) => b.numero === Number(numero))

export const SUBSECOES = {
  participacao: [
    { chave: 'registro', nome: 'Registro de Atividades' },
    { chave: 'reflexao', nome: 'Reflexão Prática' },
    { chave: 'autoavaliacao', nome: 'Autoavaliação' },
  ],
  reflexaoCritica: [
    { chave: 'aprendizadoAcademico', nome: 'Aprendizado Acadêmico' },
    { chave: 'aplicacaoPratica', nome: 'Aplicação Prática' },
    { chave: 'melhoriasNecessarias', nome: 'Melhorias Necessárias' },
  ],
  aprendizados: [
    { chave: 'reflexaoSobreExperiencias', nome: 'Reflexão sobre Experiências' },
    { chave: 'aplicacaoDosConhecimentos', nome: 'Aplicação dos Conhecimentos' },
    { chave: 'direcionamentosSugeridos', nome: 'Direcionamentos Sugeridos' },
  ],
}
