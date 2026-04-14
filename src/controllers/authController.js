const authService = require("../services/authService");
const { jsonResponse } = require("../utils/response");

const login = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");
    const { email, password } = body;

    if (!email || !password) {
      return jsonResponse(400, {
        error: "email e password são obrigatórios."
      });
    }

    const result = await authService.login({ email, password });

    return jsonResponse(200, result);
  } catch (error) {
    console.error("Erro no login:", error);

    if (error.statusCode) {
      return jsonResponse(error.statusCode, {
        error: error.message
      });
    }

    return jsonResponse(500, {
      error: "Erro interno ao realizar login."
    });
  }
};

module.exports = {
  login
};