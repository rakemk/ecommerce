const { success, failure } = require('../utils/response');
const { validateOrderPayload, validateOrderStatus } = require('../validators/order.validator');
const { createOrder, findOrdersByUserId, findAllOrdersWithUsers, findOrderById, updateOrderStatus, getOrdersSummary } = require('../repositories/orders.repository');

async function createOrderHandler(req, res, body, user) {
  const validationError = validateOrderPayload(body);
  if (validationError) {
    failure(res, 400, `${validationError.field} must be ${validationError.message}.`);
    return;
  }

  const orderId = await createOrder({
    userId: user.id,
    productName: body.product_name,
    productPrice: Number(body.product_price),
    quantity: Number(body.quantity),
  });

  success(res, 201, {
    status: true,
    message: `Order with ${orderId} created successfully`,
  });
}

async function getUserOrdersHandler(req, res, user) {
  const orders = await findOrdersByUserId(user.id);
  success(res, 200, orders.map((order) => ({
    order_id: order.id,
    product_name: order.product_name,
    product_price: order.product_price,
    quantity: order.quantity,
    status: order.status,
  })));
}

async function getAdminOrdersHandler(req, res) {
  const rows = await findAllOrdersWithUsers();
  const grouped = {};

  for (const row of rows) {
    if (!grouped[row.username]) {
      grouped[row.username] = [];
    }

    grouped[row.username].push({
      order_id: row.id,
      product_name: row.product_name,
      product_price: row.product_price,
      quantity: row.quantity,
      status: row.status,
    });
  }

  success(res, 200, grouped);
}

async function updateAdminOrderStatusHandler(req, res, body, orderId) {
  const validationError = validateOrderStatus(body.status);
  if (validationError) {
    if (validationError.message === 'required') {
      failure(res, 400, 'status must be required.');
    } else {
      failure(res, 400, validationError.message);
    }
    return;
  }

  const existingOrder = await findOrderById(orderId);
  if (!existingOrder) {
    failure(res, 404, `Order ${orderId} not found`);
    return;
  }

  await updateOrderStatus(orderId, body.status);
  success(res, 200, { success: true });
}

async function getAdminOrdersSummaryHandler(req, res) {
  const rows = await getOrdersSummary();
  const summary = {};

  for (const row of rows) {
    summary[row.username] = Number(row.total);
  }

  success(res, 200, summary);
}

module.exports = {
  createOrderHandler,
  getUserOrdersHandler,
  getAdminOrdersHandler,
  updateAdminOrderStatusHandler,
  getAdminOrdersSummaryHandler,
};
