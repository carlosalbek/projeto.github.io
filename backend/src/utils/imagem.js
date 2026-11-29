import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { PASTA_UPLOADS } from '../config/servidor.js';
import { Erro } from './Erro.js';

const MAX_IMAGEM = 12 * 1024 * 1024;
const EXTENSOES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };

function decodificarImagem(dataUrl) {
  const m = /^data:(image\/[a-z+.-]+);base64,([A-Za-z0-9+/=\s]+)$/i.exec(String(dataUrl || ''));
  if (!m) throw new Erro(400, 'Imagem inválida.');
  const ext = EXTENSOES[m[1].toLowerCase()];
  if (!ext) throw new Erro(415, 'Formato não suportado. Use JPG, PNG, WEBP ou GIF.');
  const buffer = Buffer.from(m[2], 'base64');
  if (buffer.length === 0 || buffer.length > MAX_IMAGEM) throw new Erro(413, 'A imagem deve ter até 12 MB.');
  const h = buffer.subarray(0, 12);
  const assinaturaOk = {
    jpg: h[0] === 0xff && h[1] === 0xd8,
    png: h.subarray(0, 4).toString('hex') === '89504e47',
    gif: h.subarray(0, 3).toString() === 'GIF',
    webp: h.subarray(0, 4).toString() === 'RIFF' && h.subarray(8, 12).toString() === 'WEBP',
  }[ext];
  if (!assinaturaOk) throw new Erro(415, 'O arquivo enviado não é uma imagem válida.');
  return { buffer, ext };
}

export async function salvarImagem(dataUrl) {
  const { buffer, ext } = decodificarImagem(dataUrl);
  const arquivo = `${crypto.randomUUID()}.${ext}`;
  await fs.mkdir(PASTA_UPLOADS, { recursive: true });
  await fs.writeFile(path.join(PASTA_UPLOADS, arquivo), buffer);
  return arquivo;
}

export const apagarArquivo = (arquivo) =>
  fs.rm(path.join(PASTA_UPLOADS, path.basename(arquivo)), { force: true });
