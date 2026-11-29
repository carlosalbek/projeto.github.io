# Portfólio Digital do Estudante

Frontend em React + Vite (`frontend/`) e backend em Node.js + Express + Sequelize + MySQL (`backend/`).

## Como rodar

1. Abra `backend/src/config/database.js` e coloque a senha do seu MySQL no campo `senha`.
   (O banco `portfolio` é criado sozinho se ainda não existir.)
2. Na raiz do projeto:

```bash
npm run dev
```

Na primeira vez o comando instala as dependências do `backend/` e do `frontend/` sozinho. Ele inicia juntos:

- **Backend** — http://localhost:3001 (API + MySQL)
- **Frontend** — o endereço que o Vite mostrar (normalmente http://localhost:5173)

Para servir tudo por uma porta só: `npm run build` e depois `npm start` (http://localhost:3001).

## Estrutura do backend

```
backend/src/
  config/     database.js (MySQL) e servidor.js (porta, pastas)
  models/     Foto.js (tabela "fotos")
  routes/     galeria.routes.js (GET, POST, PUT, DELETE /api/galeria)
  utils/      imagem.js (salvar/apagar imagens) e Erro.js
  app.js      Express, rotas e tratador de erros
  server.js   conecta no MySQL e liga o servidor
```

Os metadados das fotos (matéria, bimestre, título, descrição) ficam na tabela `fotos` do MySQL e os arquivos
de imagem em `backend/uploads/`.

## Onde editar os textos

Tudo em `frontend/src/content/`. **Altere só o que está entre aspas (`""`).**

| Arquivo | O que tem |
|---|---|
| `content/sesi/quemSouEu.js` | "Quem sou eu" (igual nas 4 matérias) |
| `content/sesi/matematica.js` | Todos os textos de Matemática |
| `content/sesi/cienciasDaNatureza.js` | Todos os textos de Ciências da Natureza |
| `content/sesi/cienciasHumanas.js` | Todos os textos de Ciências Humanas |
| `content/sesi/linguagens.js` | Todos os textos de Linguagens |
| `content/senai.js` | **Portfólio SENAI** (ainda vazio → "Em breve") |
| `content/perfil.js` | Nome e cabeçalho do perfil |

### Preencher o SENAI (`content/senai.js`)

Cada seção tem `texto`, `tags` e `itens`. Exemplo:

```js
'projetos-desenvolvidos': {
  texto: "Descrição geral dos projetos.\n\nSegundo parágrafo.",
  tags: ["React", "Node.js"],
  itens: [
    { titulo: "Minha Estante", descricao: "API + frontend.", link: "https://github.com/...", imagem: "/minha-estante.png", video: "" },
  ],
},
```

Imagens do SENAI: coloque o arquivo em `frontend/public/` e use `imagem: "/nome-do-arquivo.png"`.
Vídeos: cole o link do YouTube em `video`.

## Fotos (Projetos e Trabalhos do SESI)

Adicionadas direto no site, por matéria e bimestre (título, descrição, ampliar, substituir e excluir).
