const { v4: uuid } = require("uuid");
const orderRepository = require("../repositories/orderRepository");

const VALID_STATUS = ["CREATED", "PAID", "CANCELED"];

const createOrder = async ({ userId, total }) => {
  const orderId = uuid();
  const now = new Date().toISOString();

  const order = {
    PK: `USER#${userId}`,
    SK: `ORDER#${orderId}`,
    orderId,
    userId,
    total: Number(total),
    status: "CREATED",
    createdAt: now,
    updatedAt: now
  };

  await orderRepository.saveOrder(order);

  return {
    orderId,
    userId,
    total: order.total,
    status: order.status,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt
  };
};

const getAllOrdersByUser = async (userId) => {
  return orderRepository.findAllOrdersByUserId(userId);
};

const getOrderById = async ({ userId, orderId }) => {
  const order = await orderRepository.findById({ userId, orderId });

  if (!order) {
    const error = new Error("Pedido não encontrado.");
    error.statusCode = 404;
    throw error;
  }

  return order;
};

const updateOrder = async ({ userId, orderId, total, status }) => {
  if (status && !VALID_STATUS.includes(status)) {
    const error = new Error("status inválido. Use CREATED, PAID ou CANCELED.");
    error.statusCode = 400;
    throw error;
  }

  const existingOrder = await orderRepository.findById({ userId, orderId });

  if (!existingOrder) {
    const error = new Error("Pedido não encontrado.");
    error.statusCode = 404;
    throw error;
  }

  return orderRepository.updateOrder({ userId, orderId, total, status });
};

const deleteOrder = async ({ userId, orderId }) => {
  const existingOrder = await orderRepository.findById({ userId, orderId });

  if (!existingOrder) {
    const error = new Error("Pedido não encontrado.");
    error.statusCode = 404;
    throw error;
  }

  await orderRepository.deleteOrder({ userId, orderId });
};

module.exports = {
  createOrder,
  getAllOrdersByUser,
  getOrderById,
  updateOrder,
  deleteOrder
};