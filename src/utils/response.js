function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

function success(res, statusCode, payload) {
  sendJson(res, statusCode, payload);
}

function failure(res, statusCode, message, key = 'success') {
  const payload = key === 'status'
    ? { status: false, message }
    : { success: false, message };

  sendJson(res, statusCode, payload);
}

module.exports = {
  sendJson,
  success,
  failure,
};
