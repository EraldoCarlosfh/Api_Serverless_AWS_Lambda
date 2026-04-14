const orderController = require("../controllers/orderController");

exports.handler = async (event) => {
  return orderController.getOrderById(event);
};