const orderService = require("../services/orderService");
const { jsonResponse } = require("../utils/response");
const { validateCreateOrder } = require("../utils/validation");
const { authenticate } = require("../middlewares/authMiddleware");

const createOrder = async (event) => {
  try {
    const auth = authenticate(event);

    const body = JSON.parse(event.body || "{}");
    const errors = validateCreateOrder(body);

    if (errors.length > 0) {
      return jsonResponse(400, { errors });
    }

    const order = await orderService.createOrder({
      userId: auth.userId,
      total: body.total
    });

    return jsonResponse(201, order);
  } catch (error) {
    console.error("Erro ao criar pedido:", error);

    return jsonResponse(500, {
      error: "Erro interno ao criar pedido."
    });
  }
};

const getAllOrdersByUser = async (event) => {
  try {
    const auth = authenticate(event);

    const userId = auth.userId;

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