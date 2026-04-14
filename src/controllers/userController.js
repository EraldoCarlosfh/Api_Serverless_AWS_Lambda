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

    if (typeof email !== "string" || !email.includes("@")) {
      return jsonResponse(400, {
        error: "email inválido."
      });
    }

    if (typeof password !== "string" || password.length < 6) {
      return jsonResponse(400, {
        error: "password deve ter pelo menos 6 caracteres."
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

    if (error.statusCode) {
      return jsonResponse(error.statusCode, {
        error: error.message
      });
    }

    return jsonResponse(500, {
      error: "Erro interno ao criar usuário."
    });
  }
};

module.exports = {
  createUser
};