const { getPool } = require('../config/db');

async function findUserByUsername(username) {
  const [rows] = await getPool().query(
    `SELECT users.id, users.username, users.password, users.role_id, roles.name AS role_name
     FROM users
     INNER JOIN roles ON roles.id = users.role_id
     WHERE users.username = ?
     LIMIT 1`,
    [username]
  );

  return rows[0] || null;
}

async function findUserById(userId) {
  const [rows] = await getPool().query(
    `SELECT users.id, users.username, users.password, users.role_id, roles.name AS role_name
     FROM users
     INNER JOIN roles ON roles.id = users.role_id
     WHERE users.id = ?
     LIMIT 1`,
    [userId]
  );

  return rows[0] || null;
}

async function createUser({ username, password, roleId }) {
  const [result] = await getPool().query(
    'INSERT INTO users (username, password, role_id) VALUES (?, ?, ?)',
    [username, password, roleId]
  );

  return result.insertId;
}

async function getUsersWithOrders() {
  const [rows] = await getPool().query(
    `SELECT DISTINCT users.id, users.username
     FROM users
     INNER JOIN orders ON orders.user_id = users.id
     ORDER BY users.username ASC`
  );

  return rows;
}

module.exports = {
  findUserByUsername,
  findUserById,
  createUser,
  getUsersWithOrders,
};
