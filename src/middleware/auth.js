const { verifyToken } = require('../utils/jwt');
const { failure } = require('../utils/response');
const { findUserById } = require('../repositories/users.repository');

function getTokenFromHeader(req) {
  const headerValue = req.headers.authorization || req.headers.AUTHORIZATION;
  if (!headerValue) {
    return null;
  }

  const value = String(headerValue).trim();
  if (!value) {
    return null;
  }

  if (value.toLowerCase().startsWith('bearer ')) {
    return value.slice(7).trim();
  }

  return value;
}

async function requireAuth(req, res) {
  const token = getTokenFromHeader(req);
  if (!token) {
    failure(res, 401, 'Unauthorized');
    return null;
  }

  try {
    const payload = verifyToken(token);
    if (!payload || !payload.userId) {
      failure(res, 401, 'Unauthorized');
      return null;
    }

    const user = await findUserById(payload.userId);
    if (!user) {
      failure(res, 401, 'Unauthorized');
      return null;
    }

    return user;
  } catch (error) {
    failure(res, 401, 'Unauthorized');
    return null;
  }
}

module.exports = {
  getTokenFromHeader,
  requireAuth,
};
