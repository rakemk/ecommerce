function validateUsername(username) {
  if (username === undefined || username === null || String(username).trim() === '') {
    return 'required';
  }

  if (typeof username !== 'string') {
    username = String(username);
  }

  if (username.length < 3 || username.length > 10) {
    return 'be between 3 to 10 characters';
  }

  return null;
}

function validatePassword(password) {
  if (password === undefined || password === null || String(password).trim() === '') {
    return 'required';
  }

  if (typeof password !== 'string') {
    password = String(password);
  }

  if (password.length < 8 || password.length > 15) {
    return 'be between 8 to 15 characters';
  }

  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
    return 'have at least one uppercase letter, one lowercase letter, and one number';
  }

  return null;
}

function validateSignupPayload(payload) {
  const usernameError = validateUsername(payload.username);
  if (usernameError) {
    return { field: 'username', message: usernameError };
  }

  const passwordError = validatePassword(payload.password);
  if (passwordError) {
    return { field: 'password', message: passwordError };
  }

  if (payload.role === undefined || payload.role === null || String(payload.role).trim() === '') {
    return { field: 'role', message: 'required' };
  }

  return null;
}

function validateLoginPayload(payload) {
  if (payload.username === undefined || payload.username === null || String(payload.username).trim() === '') {
    return { field: 'username', message: 'required' };
  }

  if (payload.password === undefined || payload.password === null || String(payload.password).trim() === '') {
    return { field: 'password', message: 'required' };
  }

  return null;
}

module.exports = {
  validateUsername,
  validatePassword,
  validateSignupPayload,
  validateLoginPayload,
};
