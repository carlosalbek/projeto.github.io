import { Router } from 'express';
import { Foto, fotoPublica } from '../models/Foto.js';
import { BIMESTRES, MATERIAS } from '../config/servidor.js';
import { Erro } from '../utils/Erro.js';
import { apagarArquivo, salvarImagem } from '../utils/imagem.js';

export const galeriaRoutes = Router();

const texto = (valor, max) => String(valor ?? '').trim().slice(0, max);

function validarBimestre(valor) {
  const numero = Number(valor);
  if (!BIMESTRES.includes(numero)) throw new Erro(400, 'Bimestre inválido.');
  return numero;
}

async function buscarFoto(id) {
  const foto = await Foto.findByPk(id);
  if (!foto) throw new Erro(404, 'Fotografia não encontrada.');
  return foto;
}

galeriaRoutes.get('/', async (req, res) => {
  const where = req.query.materia ? { materia: String(req.query.materia) } : {};
  const fotos = await Foto.findAll({ where, order: [['bimestre', 'ASC'], ['createdAt', 'ASC']] });
  res.json(fotos.map(fotoPublica));
});

galeriaRoutes.post('/', async (req, res) => {
  const { materia, bimestre, titulo, descricao, imagem } = req.body;
  if (!MATERIAS.includes(materia)) throw new Erro(400, 'Matéria inválida.');
  const numeroBimestre = validarBimestre(bimestre);

  const arquivo = await salvarImagem(imagem);
  try {
    const foto = await Foto.create({
      materia,
      bimestre: numeroBimestre,
      titulo: texto(titulo, 120),
      descricao: texto(descricao, 2000),
      arquivo,
    });
    res.status(201).json(fotoPublica(foto));
  } catch (erro) {
    await apagarArquivo(arquivo);
    throw erro;
  }
});

galeriaRoutes.put('/:id', async (req, res) => {
  const { titulo, descricao, bimestre, imagem } = req.body;
  const foto = await buscarFoto(req.params.id);
  const novoArquivo = imagem ? await salvarImagem(imagem) : null;
  const antigo = foto.arquivo;

  try {
    if (titulo !== undefined) foto.titulo = texto(titulo, 120);
    if (descricao !== undefined) foto.descricao = texto(descricao, 2000);
    if (bimestre !== undefined) foto.bimestre = validarBimestre(bimestre);
    if (novoArquivo) foto.arquivo = novoArquivo;
    await foto.save();
  } catch (erro) {
    if (novoArquivo) await apagarArquivo(novoArquivo);
    throw erro;
  }
  if (novoArquivo) await apagarArquivo(antigo);
  res.json(fotoPublica(foto));
});

galeriaRoutes.delete('/:id', async (req, res) => {
  const foto = await buscarFoto(req.params.id);
  const arquivo = foto.arquivo;
  await foto.destroy();
  await apagarArquivo(arquivo);
  res.json({ ok: true });
});
