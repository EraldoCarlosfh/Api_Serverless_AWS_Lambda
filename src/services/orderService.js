const { v4: uuid } = require("uuid");
const orderRepository = require("../repositories/orderRepository");

const createOrder = async ({ userId, total }) => {
  const orderId = uuid();
  const createdAt = new Date().toISOString();

  const order = {
    PK: `USER#${userId}`,
    SK: `ORDER#${createdAt}#${orderId}`,
    orderId,
    userId,
    total: Number(total),
    createdAt
  };

  await orderRepository.save(order);

  return {
    orderId,
    createdAt
  };
};

const getOrdersByUser = async (userId) => {
  return orderRepository.findByUserId(userId);
};

module.exports = {
  createOrder,
  getOrdersByUser
};