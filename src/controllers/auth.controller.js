const { createUser, findUserByUsername } = require('../repositories/users.repository');
const { findRoleById } = require('../repositories/roles.repository');
const { hashPassword, comparePassword } = require('../utils/password');
const { signToken } = require('../utils/jwt');
const { success, failure } = require('../utils/response');
const { validateSignupPayload, validateLoginPayload } = require('../validators/auth.validator');

async function signupHandler(req, res, body) {
  const validationError = validateSignupPayload(body);
  if (validationError) {
    failure(res, 400, `${validationError.field} must be ${validationError.message}.`);
    return;
  }

  const role = await findRoleById(body.role);
  if (!role) {
    failure(res, 400, `role must be a valid role id.`);
    return;
  }

  const existingUser = await findUserByUsername(body.username);
  if (existingUser) {
    failure(res, 400, `Username ${body.username} already present`);
    return;
  }

  const hashedPassword = await hashPassword(body.password);
  await createUser({
    username: body.username,
    password: hashedPassword,
    roleId: body.role,
  });

  success(res, 201, { success: true });
}

async function loginHandler(req, res, body) {
  const validationError = validateLoginPayload(body);
  if (validationError) {
    failure(res, 400, `${validationError.field} must be ${validationError.message}.`);
    return;
  }

  const user = await findUserByUsername(body.username);
  if (!user) {
    failure(res, 400, 'Username/Password is invalid');
    return;
  }

  const isValid = await comparePassword(body.password, user.password);
  if (!isValid) {
    failure(res, 400, 'Username/Password is invalid');
    return;
  }

  const token = signToken({ userId: user.id });
  success(res, 200, {
    success: true,
    token,
  });
}

module.exports = {
  signupHandler,
  loginHandler,
};
