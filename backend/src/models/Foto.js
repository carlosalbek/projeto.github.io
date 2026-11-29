import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const Foto = sequelize.define('Foto', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  materia: { type: DataTypes.STRING(40), allowNull: false },
  bimestre: { type: DataTypes.TINYINT, allowNull: false },
  titulo: { type: DataTypes.STRING(120), allowNull: false, defaultValue: '' },
  descricao: { type: DataTypes.TEXT, allowNull: false },
  arquivo: { type: DataTypes.STRING(100), allowNull: false },
}, {
  tableName: 'fotos',
});

export const fotoPublica = (f) => ({
  id: f.id,
  materia: f.materia,
  bimestre: f.bimestre,
  titulo: f.titulo,
  descricao: f.descricao,
  url: `/uploads/${f.arquivo}`,
  criadoEm: f.createdAt,
  atualizadoEm: f.updatedAt,
});
