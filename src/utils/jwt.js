const jwt = require('jsonwebtoken');
const { getEnv } = require('../config/env');

function signToken(payload) {
  const env = getEnv();
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '12h' });
}

function verifyToken(token) {
  const env = getEnv();
  return jwt.verify(token, env.JWT_SECRET);
}

module.exports = {
  signToken,
  verifyToken,
};
