const { readJsonBody } = require('../utils/http');
const { sendJson, failure } = require('../utils/response');
const { createRoleHandler } = require('../controllers/role.controller');
const { loginHandler, signupHandler } = require('../controllers/auth.controller');
const { createOrderHandler, getUserOrdersHandler, getAdminOrdersHandler, updateAdminOrderStatusHandler, getAdminOrdersSummaryHandler } = require('../controllers/order.controller');
const { requireAuth } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/admin');

function matchAdminOrderPath(pathname) {
  const match = pathname.match(/^\/admin\/order\/(\d+)$/);
  if (!match) {
    return null;
  }

  return Number(match[1]);
}

async function handleRequest(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const { pathname } = url;

  try {
    if (req.method === 'GET' && pathname === '/health') {
      sendJson(res, 200, { success: true });
      return;
    }

    if (req.method === 'POST' && pathname === '/role') {
      const body = await readJsonBody(req);
      await createRoleHandler(req, res, body);
      return;
    }

    if (req.method === 'POST' && pathname === '/signup') {
      const body = await readJsonBody(req);
      await signupHandler(req, res, body);
      return;
    }

    if (req.method === 'POST' && pathname === '/login') {
      const body = await readJsonBody(req);
      await loginHandler(req, res, body);
      return;
    }

    if (req.method === 'POST' && pathname === '/order') {
      const user = await requireAuth(req, res);
      if (!user) {
        return;
      }

      const body = await readJsonBody(req);
      await createOrderHandler(req, res, body, user);
      return;
    }

    if (req.method === 'GET' && pathname === '/orders') {
      const user = await requireAuth(req, res);
      if (!user) {
        return;
      }

      await getUserOrdersHandler(req, res, user);
      return;
    }

    if (req.method === 'GET' && pathname === '/admin/orders') {
      const admin = await requireAdmin(req, res);
      if (!admin) {
        return;
      }

      await getAdminOrdersHandler(req, res);
      return;
    }

    if (req.method === 'PUT' && pathname.startsWith('/admin/order/')) {
      const admin = await requireAdmin(req, res);
      if (!admin) {
        return;
      }

      const orderId = matchAdminOrderPath(pathname);
      if (!orderId) {
        failure(res, 404, 'Order not found');
        return;
      }

      const body = await readJsonBody(req);
      await updateAdminOrderStatusHandler(req, res, body, orderId);
      return;
    }

    if (req.method === 'GET' && pathname === '/admin/orders/summary') {
      const admin = await requireAdmin(req, res);
      if (!admin) {
        return;
      }

      await getAdminOrdersSummaryHandler(req, res);
      return;
    }

    failure(res, 404, 'Route not found');
  } catch (error) {
    failure(res, 400, error.message || 'Bad Request');
  }
}

module.exports = {
  handleRequest,
};
