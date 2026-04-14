const orderService = require("../services/orderService");
const { jsonResponse } = require("../utils/response");
const { 
  validateCreateOrder, 
  validateGetAllOrders, 
  validateGetOrderById, 
  validateDeleteOrder, 
  validateUpdateOrder  
} = require("../utils/validation");
const { authenticate } = require("../middlewares/authMiddleware");

const createOrder = async (event) => {
  try {
    const auth = authenticate(event);
    const userId = auth.userId;
    const body = JSON.parse(event.body || "{}");

    const errors = validateCreateOrder(body);

    if (errors.length > 0) {
      return jsonResponse(400, { errors });
    }

    const order = await orderService.createOrder({
      userId,
      total: body.total
    });

    return jsonResponse(201, order);
  } catch (error) {
    console.error("Erro ao criar pedido:", error);

    return jsonResponse(error.statusCode || 500, {
      error: error.message || "Erro interno ao criar pedido."
    });
  }
};

const getAllOrdersByUser = async (event) => {
  try {
    const auth = authenticate(event);
    const userId = auth.userId;

    const errors = validateGetAllOrders(userId);

    if (errors.length > 0) {
      return jsonResponse(400, { errors });
    }

    const orders = await orderService.getAllOrdersByUser(userId);

    return jsonResponse(200, orders);
  } catch (error) {
    console.error("Erro ao buscar pedidos:", error);

    return jsonResponse(500, {
      error: "Erro interno ao buscar pedidos."
    });
  }
};

const getOrderById = async (event) => {
  try {
    const auth = authenticate(event);
    const orderId = event.pathParameters?.orderId;
    const userId = auth.userId;

    const errors = validateGetOrderById(userId, orderId);

    if (errors.length > 0) {
      return jsonResponse(400, { errors });
    }

    const order = await orderService.getOrderById({
      userId,
      orderId
    });

    return jsonResponse(200, order);
  } catch (error) {
    console.error("Erro ao buscar pedido por id:", error);

    return jsonResponse(error.statusCode || 500, {
      error: error.message || "Erro interno ao buscar pedido."
    });
  }
};

const updateOrder = async (event) => {
  try {
    const auth = authenticate(event);
    const userId = auth.userId;
    const orderId = event.pathParameters?.orderId;
    const body = JSON.parse(event.body || "{}");

    const errors = validateUpdateOrder(orderId, body.total, body.status);

    if (errors.length > 0) {
      return jsonResponse(400, { errors });
    }

    const updatedOrder = await orderService.updateOrder({
      userId,
      orderId,
      total: body.total,
      status: body.status
    });

    return jsonResponse(200, updatedOrder);
  } catch (error) {
    console.error("Erro ao atualizar pedido:", error);

    return jsonResponse(error.statusCode || 500, {
      error: error.message || "Erro interno ao atualizar pedido."
    });
  }
};

const deleteOrder = async (event) => {
  try {
    const auth = authenticate(event);
    const userId = auth.userId;
    const orderId = event.pathParameters?.orderId;

    const errors = validateDeleteOrder(orderId);

    if (errors.length > 0) {
      return jsonResponse(400, { errors });
    }

    await orderService.deleteOrder({
      userId,
      orderId
    });

    return jsonResponse(200, {
      message: "Pedido removido com sucesso."
    });
  } catch (error) {
    console.error("Erro ao remover pedido:", error);

    return jsonResponse(error.statusCode || 500, {
      error: error.message || "Erro interno ao remover pedido."
    });
  }
};

module.exports = {
  createOrder,
  getAllOrdersByUser,
  getOrderById,
  updateOrder,
  deleteOrder
};