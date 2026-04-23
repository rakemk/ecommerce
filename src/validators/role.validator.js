function validateRoleName(name) {
  if (name === undefined || name === null || String(name).trim() === '') {
    return 'required';
  }

  if (name !== 'user' && name !== 'admin') {
    return `Role ${name} is invalid`;
  }

  return null;
}

module.exports = {
  validateRoleName,
};
