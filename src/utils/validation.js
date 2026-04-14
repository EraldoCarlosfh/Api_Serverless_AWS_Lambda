const validateCreateOrder = (body) => {
  const errors = [];

  if (!body || typeof body !== "object") {
    errors.push("Body da requisição inválido.");
    return errors;
  }

  if (!body.userId || typeof body.userId !== "string") {
    errors.push("userId é obrigatório e deve ser string.");
  }

  if (body.total === undefined || body.total === null || Number.isNaN(Number(body.total))) {
    errors.push("total é obrigatório e deve ser numérico.");
  }

  return errors;
};

const validateGetAllOrders = (userId) => {
  const errors = [];

  if (!userId || typeof userId !== "string") {
    errors.push("userId é obrigatório e deve ser string.");
  }

  return errors;
};

const validateGetOrderById = (userId, orderId) => {
  const errors = [];

  if (!userId || typeof userId !== "string") {
    errors.push("userId é obrigatório e deve ser string.");
  }

  if (!orderId || typeof orderId !== "string") {
    errors.push("orderId é obrigatório e deve ser string.");
  }

  return errors;
};

const validateUpdateOrder = (orderId, total, status) => {
  const errors = [];

  if (!orderId || typeof orderId !== "string") {
    errors.push("orderId é obrigatório.");
  }

  if (total === undefined && status === undefined) {
    errors.push("Informe ao menos um campo para atualização: total ou status.");
  }

  return errors;
};

const validateDeleteOrder = (orderId) => {
  const errors = [];

  if (!orderId || typeof orderId !== "string") {
    errors.push("orderId é obrigatório.");
  }

  return errors;
};

module.exports = {
  validateCreateOrder,
  validateGetAllOrders,
  validateGetOrderById,
  validateUpdateOrder,
  validateDeleteOrder
};