const { createRole, findRoleByName } = require('../repositories/roles.repository');
const { validateRoleName } = require('../validators/role.validator');
const { success, failure } = require('../utils/response');

async function createRoleHandler(req, res, body) {
  const validationError = validateRoleName(body.name);
  if (validationError) {
    if (validationError === 'required') {
      failure(res, 400, 'name must be required.');
    } else {
      failure(res, 400, validationError);
    }
    return;
  }

  const existingRole = await findRoleByName(body.name);
  if (existingRole) {
    failure(res, 400, `Role with ${body.name} is already present`);
    return;
  }

  const id = await createRole(body.name);
  success(res, 201, {
    success: true,
    message: 'Role created successfully',
    id,
  });
}

module.exports = {
  createRoleHandler,
};
