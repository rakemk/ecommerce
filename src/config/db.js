const mysql = require('mysql2/promise');
const { getEnv } = require('./env');

let pool;

function getPool() {
  if (!pool) {
    const env = getEnv();
    pool = mysql.createPool({
      host: env.DB_HOST,
      port: env.DB_PORT,
      user: env.DB_USER,
      password: env.DB_PASSWORD,
      database: env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      namedPlaceholders: false,
      decimalNumbers: true,
    });
  }

  return pool;
}

module.exports = {
  getPool,
};
