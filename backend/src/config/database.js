import mysql from 'mysql2/promise';
import { Sequelize } from 'sequelize';

export const CONFIG_BANCO = {
  nome: 'portfolio',
  usuario: 'root',
  senha: '123456789',
  host: 'localhost',
  porta: 3306,
};

export const sequelize = new Sequelize(CONFIG_BANCO.nome, CONFIG_BANCO.usuario, CONFIG_BANCO.senha, {
  host: CONFIG_BANCO.host,
  port: CONFIG_BANCO.porta,
  dialect: 'mysql',
  logging: false,
});

export async function criarBancoSeNaoExistir() {
  const conexao = await mysql.createConnection({
    host: CONFIG_BANCO.host,
    port: CONFIG_BANCO.porta,
    user: CONFIG_BANCO.usuario,
    password: CONFIG_BANCO.senha,
  });
  await conexao.query(
    `CREATE DATABASE IF NOT EXISTS \`${CONFIG_BANCO.nome}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  );
  await conexao.end();
}
