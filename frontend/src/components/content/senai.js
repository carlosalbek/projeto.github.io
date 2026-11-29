// ==========================================================================
//  CONTEÚDO DO PORTFÓLIO SESI — edite aqui.
//
//  Estrutura:  sesi[área][bimestre][tópico] = { texto, itens, tags }
//
//  Áreas:    matematica | ciencias-da-natureza | ciencias-humanas | linguagens
//  Bimestre: 1 | 2 | 3 | 4
//  Tópicos:  quem-sou-eu | fundamentos-teoricos | participacao-em-sala | projetos |
//            reflexao-critica | conexoes-interdisciplinares | aprendizados-para-a-vida
//
//  Cada tópico aceita (todos opcionais):
//    texto:  'Parágrafo.\n\nOutro parágrafo.'      (linha em branco = novo parágrafo)
//    tags:   ['Álgebra', 'Funções']
//    itens:  [{ titulo, descricao, link, imagem, video }]
//              link   = URL externa            imagem = URL ou arquivo em /public (ex.: '/img/foto.jpg')
//              video  = link do YouTube
//
//  Tópico não preenchido aparece como "Em breve".
//
//  EXEMPLO (copie, cole e troque pelos seus dados):
//
//  export const sesi = {
//    matematica: {
//      1: {
//        'fundamentos-teoricos': {
//          texto: 'Neste bimestre estudei funções do 1º grau...',
//          tags: ['Funções', 'Gráficos'],
//          itens: [
//            { titulo: 'Lista de exercícios', descricao: 'Resolução comentada.', link: 'https://...' },
//          ],
//        },
//      },
//    },
//  }
// ==========================================================================
export const sesi = {
  matematica: {},
  'ciencias-da-natureza': {},
  'ciencias-humanas': {},
  linguagens: {},
}
