
export const senai = {
  'projetos-desenvolvidos': {
    texto: "Durante este ano, desenvolvi três projetos importantes no SENAI.\n\nO primeiro foi o LACEJG, voltado à criação de um site para os Jogos Internos do SESI. Nosso trabalho foi apresentado e avaliado pelos professores, e o projeto vencedor seria escolhido para ser utilizado nos Jogos Internos.\n\nOutro projeto foi a criação do Portfólio SESI/SENAI, que reúne informações sobre minha trajetória, experiências, atividades e aprendizados nas duas instituições.\n\nPor último, participei do Projeto Integrador, que consistiu no desenvolvimento de um site para denúncias de maus-tratos contra animais, além de apoiar o encaminhamento de casos de recolhimento e adoção para ONGs.",
    tags: ["LACEJG", "Portfólio SESI/SENAI", "Projeto Integrador"],
    itens: [
      {
        titulo: "LACEJG — Jogos Internos",
        descricao: "Criação de um site para os Jogos Internos do SESI, apresentado e avaliado pelos professores."
      },
      {
        titulo: "Portfólio SESI/SENAI",
        descricao: "Desenvolvimento de um portfólio dividido entre as duas instituições, reunindo informações sobre minha trajetória escolar."
      },
      {
        titulo: "Projeto Integrador — Proteção Animal",
        descricao: "Criação de um site para denúncias de maus-tratos e encaminhamento de animais para adoção e ONGs."
      }
    ]
  },

  'codigos-produzidos': {
    texto: "const express = require('express') ;const cors = require('cors');const app = express();app.use(cors());app.use(express.json({ limit: '12mb' }));app.use('/api', require('./routes'));app.use((req, res) => res.status(404).json({ erro: 'Rota não encontrada.' }));const PORT = process.env.PORT || 3001;app.listen(PORT, () => console.log(`CANNE API rodando em http://localhost:${PORT}`));.",
    tags: ["HTML", "CSS", "JavaScript", "React"],
    itens: []
  },

  'registros-fotograficos': {
    texto: "Esta seção reúne fotografias e capturas de tela das atividades realizadas durante o curso, incluindo as etapas de desenvolvimento, interfaces dos projetos e apresentações.",
    tags: ["Projetos", "Atividades práticas", "Apresentações"],
    itens: [
      {
        titulo: "Projeto CANNE - Projeto Integrador",
        descricao: "Projeto integrador desenvolvido para denuncia de maus-tratos",
        imagem: "/img/image.png",
      },
      {
        titulo: "Projeto LACEJG - Projeto Jogos Estudantis ",
        descricao: "Projeto para o jogos estudantis sesi",
        imagem: "/img/jogosEstudantis.png"
      }
    ]
  },

  videos: {
  texto: "Vídeos demonstrativos dos projetos desenvolvidos.",
  tags: ["Demonstrações", "Apresentações"],
  itens: [
    {
      titulo: "Pitch projeto CANNE - Integrador",
      descricao: "Apresentação do Projeto Integrador.",
      video: "/videos/Pitch.Canne.mp4"
    }
  ]
},

  'relatorios-tecnicos': {
    texto: "",
    tags: [],
    itens: [
      {
      titulo: "Relatório Técnico - Projeto Portfólio",
      descricao: "Documento com informações sobre o desenvolvimento do projeto.",
      pdf: "/pdfs/Carlos-alberto-passo3.docx.pdf"
    },
    {
      titulo: "Relatório Técnico - SENAI",
      descricao: "Documentação das atividades realizadas.",
      pdf: "/pdfs/Carlos-Alberto3D-passo2.pdf"
    }
    ]
  },

  'aprendizagens-construidas': {
    texto: "  Durante o curso, aprendi muitas coisas que antes não conhecia. No começo, tive certa dificuldade para entender alguns conteúdos, principalmente na parte de programação, backend e banco de dados, pois eram assuntos novos para mim. Com o desenvolvimento do site dos Jogos Internos do SESI, comecei a entender melhor como as coisas funcionam por trás de um sistema, como as informações são armazenadas, carregadas e utilizadas. Também tive contato com Portugol e outras ferramentas que me ajudaram a desenvolver meu raciocínio lógico. Sei que ainda tenho muito a aprender, mas essas experiências me fizeram enxergar a programação de uma maneira diferente e entender melhor como um projeto sai da ideia e se transforma em algo que pode ser utilizado pelas pessoas.",
    tags: [],
    itens: []
  },

  'competencias-desenvolvidas': {
    texto: "A criação do site dos Jogos Internos do SESI foi uma das experiências que mais contribuíram para o desenvolvimento das minhas habilidades durante o curso. Esse projeto abriu minha mente para enxergar a programação de outra forma, pois precisei pensar em como uma ideia poderia se transformar em um sistema funcional, desde a organização das informações até o funcionamento de cada parte do site. Durante esse processo, comecei a compreender melhor como acontece a comunicação entre o frontend e o backend, como as informações são enviadas e recebidas e de que maneira funciona o carregamento e o armazenamento dos dados em um banco de dados. Também tive contato com conceitos de rotas, requisições e organização do código, percebendo que cada parte possui uma função importante para que o projeto funcione corretamente. Além da parte técnica, desenvolvi minha capacidade de resolver problemas, pesquisar soluções, testar funcionalidades e pensar em diferentes maneiras de construir um projeto. Essas experiências me ajudaram a entender melhor a lógica por trás da programação e mostraram que desenvolver um site vai muito além de criar sua aparência. Ainda tenho bastante coisa para aprender e melhorar, mas acredito que evoluí na forma de pensar e enxergar a área da tecnologia.",
    tags: [],
    itens: []
  },

  autoavaliacao: {
    texto: "Ao longo deste ano, tive contato com muitos conteúdos e experiências novas, o que tornou o aprendizado um pouco difícil em alguns momentos. Aprender coisas diferentes do que eu estava acostumado, como programação, desenvolvimento de backend, banco de dados e até mesmo Portugol, foi um desafio. Mesmo com essas dificuldades, acredito que consegui me sair até que bem e aprender bastante durante as atividades e projetos realizados.Sei que ainda preciso melhorar muito, principalmente se decidir seguir nessa área profissionalmente, pois existem muitos conhecimentos que ainda preciso desenvolver e praticar. Como o ano letivo ainda não terminou, pretendo continuar me esforçando, estudando e dando o meu melhor para conseguir a aprovação e finalizar essa etapa com um bom resultado.",
    tags: [],
    itens: []
  }
};
