import { app } from './app.js';
import { criarBancoSeNaoExistir, sequelize } from './config/database.js';
import { PORTA } from './config/servidor.js';
import './models/Foto.js';

try {
  await criarBancoSeNaoExistir();
  await sequelize.authenticate();

  await sequelize.sync({ alter: true });
  console.log('[backend] Banco de dados conectado.');
  app.listen(PORTA, () => console.log(`[backend] API do portfólio em http://localhost:${PORTA}`));
} catch (erro) {
  console.error('[backend] Não foi possível conectar ao banco:', erro.message);
  process.exit(1);
}
