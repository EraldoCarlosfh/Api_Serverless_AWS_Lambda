const orderService = require("../services/orderService");
const { jsonResponse } = require("../utils/response");
const { validateCreateOrder } = require("../utils/validation");

const createOrder = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");
    const errors = validateCreateOrder(body);

    if (errors.length > 0) {
      return jsonResponse(400, { errors });
    }

    const result = await orderService.createOrder(body);

    return jsonResponse(201, result);
  } catch (error) {
    console.error("Erro ao criar pedido:", error);

    return jsonResponse(500, {
      error: "Erro interno ao criar pedido."
    });
  }
};

const getAllOrdersByUser = async (event) => {
  try {
    const userId = event.queryStringParameters?.userId;

    if (!userId) {
      return jsonResponse(400, {
        error: "userId é obrigatório."
      });
    }

    const orders = await orderService.getOrdersByUser(userId);

    return jsonResponse(200, orders);
  } catch (error) {
    console.error("Erro ao buscar pedidos:", error);

    return jsonResponse(500, {
      error: "Erro interno ao buscar pedidos."
    });
  }
};

module.exports = {
  createOrder,
  getAllOrdersByUser
};