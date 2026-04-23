const { requireAuth } = require('./auth');
const { failure } = require('../utils/response');

async function requireAdmin(req, res) {
  const user = await requireAuth(req, res);
  if (!user) {
    return null;
  }

  if (user.role_name !== 'admin') {
    failure(res, 402, 'Forbidden');
    return null;
  }

  return user;
}

module.exports = {
  requireAdmin,
};
