export const AREAS = [
    {
        id: "matematica",
        nome: "Matemática", 
        descricao: "Registros, projetos e reflexões na disciplina de Matemática",
        cor: "#2563eb",
        fundo:" #eff6ff",
        icone: "∑",
    },
    {
        id: "ciencias-da-natureza",
        nome: "Ciências da Natureza", 
        descricao: "Registros, projetos e reflexões na disciplina de Ciências da Natureza",
        cor: "#059669",
        fundo:" #ecfdf5",
        icone: "⚗",
    },
    {
        id: "ciencias-humanas",
        nome: "Ciências Humanas", 
        descricao: "Registros, projetos e reflexões na disciplina de Ciências Humanas",
        cor: "#d97706",
        fundo:" #fffbeb",
        icone: "⌂",
    },
    {
        id: "linguagens",
        nome: "Linguagens", 
        descricao: "Registros, projetos e reflexões na disciplina de Linguagens",
        cor: "#7c3aed",
        fundo:" #f5f3ff",
        icone: "✎",
    },
]

export const BIMESTRES = [1,2,3,4]

export const TOPICOS = [
    {id: "quem sou eu", nome: "Quem eu sou",},
    {id: "fundamentos-teoricos", nome: "Fundamentos teóricos"},
    {id: "participacao-em-sala", nome: "Quem eu sou"},
    {id: "projetos", nome: "Projetos",},
    {id: "reflexao-critica", nome: "Reflexão Crítica",},
    {id: "conexoes-interdisciplinares", nome: "Conexões interdisciplinares",},
    {id: "aprendizados-para-a-vida", nome: "Aprendizadas para a vida",},
    
]

export const getArea = (id) => AREAS.find((a) => a.id === id)
export const getTopico = (id) => AREAS.find((t) => t.id === id)
export const isBimestre = (b) => BIMESTRES.includes(Number(b))
