const { getPool } = require('../config/db');

async function findRoleByName(name) {
  const [rows] = await getPool().query('SELECT id, name FROM roles WHERE name = ? LIMIT 1', [name]);
  return rows[0] || null;
}

async function findRoleById(id) {
  const [rows] = await getPool().query('SELECT id, name FROM roles WHERE id = ? LIMIT 1', [id]);
  return rows[0] || null;
}

async function createRole(name) {
  const [result] = await getPool().query('INSERT INTO roles (name) VALUES (?)', [name]);
  return result.insertId;
}

module.exports = {
  findRoleByName,
  findRoleById,
  createRole,
};
