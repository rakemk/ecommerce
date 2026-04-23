const fs = require('fs/promises');
const path = require('path');
const mysql = require('mysql2/promise');
const { getEnv } = require('./env');

function escapeIdentifier(value) {
  return String(value).replace(/`/g, '``');
}

async function initializeDatabase() {
  const env = getEnv();
  const schemaPath = path.resolve(process.cwd(), 'db', 'schema.sql');
  const schemaSql = await fs.readFile(schemaPath, 'utf-8');

  const adminConnection = await mysql.createConnection({
    host: env.DB_HOST,
    port: env.DB_PORT,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
  });

  try {
    const databaseName = escapeIdentifier(env.DB_NAME);
    await adminConnection.query(`CREATE DATABASE IF NOT EXISTS \`${databaseName}\``);
  } finally {
    await adminConnection.end();
  }

  const schemaConnection = await mysql.createConnection({
    host: env.DB_HOST,
    port: env.DB_PORT,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
    multipleStatements: true,
  });

  try {
    await schemaConnection.query(schemaSql);
  } finally {
    await schemaConnection.end();
  }
}

module.exports = {
  initializeDatabase,
};