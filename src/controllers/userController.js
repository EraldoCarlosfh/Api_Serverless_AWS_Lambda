const userService = require("../services/userService");
const { jsonResponse } = require("../utils/response");

const createUser = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");

    const { name, email, document, phone, password, dateOfBirth } = body;

    if (!name || !email || !document || !phone || !password || !dateOfBirth) {
      return jsonResponse(400, {
        error: "name, email, document, phone, password e dateOfBirth são obrigatórios."
      });
    }

    const user = await userService.createUser({
      name,
      email,
      document,
      phone,
      password,
      dateOfBirth
    });

    return jsonResponse(201, user);
  } catch (error) {
    console.error("Erro ao criar usuário:", error);

    return jsonResponse(500, {
      error: "Erro interno ao criar usuário."
    });
  }
};

module.exports = {
  createUser
};