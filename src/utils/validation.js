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

module.exports = {
  validateCreateOrder
};