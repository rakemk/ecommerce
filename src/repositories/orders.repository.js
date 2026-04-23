const { getPool } = require('../config/db');

async function createOrder({ userId, productName, productPrice, quantity }) {
  const [result] = await getPool().query(
    'INSERT INTO orders (user_id, product_name, product_price, quantity, status) VALUES (?, ?, ?, ?, ?)',
    [userId, productName, productPrice, quantity, 'new']
  );

  return result.insertId;
}

async function findOrdersByUserId(userId) {
  const [rows] = await getPool().query(
    `SELECT id, product_name, product_price, quantity, status
     FROM orders
     WHERE user_id = ?
     ORDER BY id DESC`,
    [userId]
  );

  return rows;
}

async function findAllOrdersWithUsers() {
  const [rows] = await getPool().query(
    `SELECT orders.id, orders.product_name, orders.product_price, orders.quantity, orders.status, users.username
     FROM orders
     INNER JOIN users ON users.id = orders.user_id
     ORDER BY users.username ASC, orders.id DESC`
  );

  return rows;
}

async function findOrderById(orderId) {
  const [rows] = await getPool().query(
    `SELECT orders.id, orders.user_id, orders.product_name, orders.product_price, orders.quantity, orders.status, users.username
     FROM orders
     INNER JOIN users ON users.id = orders.user_id
     WHERE orders.id = ?
     LIMIT 1`,
    [orderId]
  );

  return rows[0] || null;
}

async function updateOrderStatus(orderId, status) {
  const [result] = await getPool().query('UPDATE orders SET status = ? WHERE id = ?', [status, orderId]);
  return result.affectedRows;
}

async function getOrdersSummary() {
  const [rows] = await getPool().query(
    `SELECT users.username, SUM(orders.product_price * orders.quantity) AS total
     FROM orders
     INNER JOIN users ON users.id = orders.user_id
     GROUP BY users.username
     ORDER BY users.username ASC`
  );

  return rows;
}

module.exports = {
  createOrder,
  findOrdersByUserId,
  findAllOrdersWithUsers,
  findOrderById,
  updateOrderStatus,
  getOrdersSummary,
};
