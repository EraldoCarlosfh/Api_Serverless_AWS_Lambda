const userController = require("../controllers/userController");

exports.handler = async (event) => {
  return userController.createUser(event);
};