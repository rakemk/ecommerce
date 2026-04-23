function validateOrderPayload(payload) {
  if (payload.product_name === undefined || payload.product_name === null || String(payload.product_name).trim() === '') {
    return { field: 'product_name', message: 'required' };
  }

  if (typeof payload.product_name !== 'string') {
    payload.product_name = String(payload.product_name);
  }

  if (payload.product_name.length < 3 || payload.product_name.length > 10) {
    return { field: 'product_name', message: 'be between 3 to 10 characters' };
  }

  if (payload.product_price === undefined || payload.product_price === null || String(payload.product_price).trim() === '') {
    return { field: 'product_price', message: 'required' };
  }

  const productPrice = Number(payload.product_price);
  if (Number.isNaN(productPrice)) {
    return { field: 'product_price', message: 'be a numeric value' };
  }

  if (productPrice < 100 || productPrice > 1000) {
    return { field: 'product_price', message: 'be between 100 to 1000' };
  }

  if (payload.quantity === undefined || payload.quantity === null || String(payload.quantity).trim() === '') {
    return { field: 'quantity', message: 'required' };
  }

  const quantity = Number(payload.quantity);
  if (Number.isNaN(quantity)) {
    return { field: 'quantity', message: 'be a numeric value' };
  }

  if (quantity < 1 || quantity > 10) {
    return { field: 'quantity', message: 'be between 1 to 10' };
  }

  return null;
}

function validateOrderStatus(status) {
  if (status === undefined || status === null || String(status).trim() === '') {
    return { field: 'status', message: 'required' };
  }

  if (!['new', 'shipped', 'fulfilled'].includes(status)) {
    return { field: 'status', message: `Order status ${status} is invalid` };
  }

  return null;
}

module.exports = {
  validateOrderPayload,
  validateOrderStatus,
};
