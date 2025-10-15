import { Sequelize } from 'sequelize';
import 'dotenv/config';

const { PG_PORT, PG_DB, PG_USER, PG_PASSWORD, PG_LOGGING, PG_HOST } = process.env;

if (!PG_DB || !PG_USER || !PG_PASSWORD) {
  throw new Error('Ambiente Incompleto: defina PG_DB, PG_USER e PG_PASSWORD no .env');
}

export const sequelize = new Sequelize(PG_DB, PG_USER, PG_PASSWORD, {
  host: PG_HOST ?? 'localhost',
  port: Number(PG_PORT ?? '5432'),
  dialect: 'postgres',
  logging: PG_LOGGING === 'true' ? console.log : false,
  define: {
    timestamps: false
  }
});

export async function initDatabase(force = false) {
  try {
    await sequelize.authenticate();
    console.log('Conexão com Postgres estabelecida com sucesso.');
    await sequelize.sync({ force });
    console.log('Modelos sincronizados.');
  } catch (err) {
    console.error('Erro ao conectar/sincronizar com o banco:', err);
    throw err;
  }
}