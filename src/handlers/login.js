const authController = require("../controllers/authController");

exports.handler = async (event) => {
  return authController.login(event);
};