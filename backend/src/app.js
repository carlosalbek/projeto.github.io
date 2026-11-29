import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { galeriaRoutes } from './routes/galeria.routes.js';
import { PASTA_SITE, PASTA_UPLOADS } from './config/servidor.js';

export const app = express();

app.use(express.json({ limit: '20mb' }));

app.get('/api/saude', (req, res) => {
  res.json({ ok: true });
});

app.use('/api/galeria', galeriaRoutes);
app.use('/api', (req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

app.use('/uploads', express.static(PASTA_UPLOADS, { immutable: true, maxAge: '1y' }));

if (fs.existsSync(PASTA_SITE)) {
  app.use(express.static(PASTA_SITE));
  app.get('/{*rota}', (req, res) => res.sendFile(path.join(PASTA_SITE, 'index.html')));
}

app.use((erro, req, res, _next) => {
  let status = erro.status || 500;
  let mensagem = erro.message;
  if (erro.type === 'entity.too.large') { status = 413; mensagem = 'Arquivo muito grande.'; }
  else if (erro.type === 'entity.parse.failed') { status = 400; mensagem = 'JSON inválido.'; }
  else if (status === 500) { console.error(erro); mensagem = 'Erro interno do servidor.'; }
  res.status(status).json({ erro: mensagem });
});
