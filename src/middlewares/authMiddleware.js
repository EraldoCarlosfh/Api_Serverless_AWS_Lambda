const { verifyToken } = require("../services/tokenService");

const authenticate = (event) => {
  const authHeader = event.headers?.Authorization || event.headers?.authorization;

  if (!authHeader) {
    throw { statusCode: 401, message: "Token não informado." };
  }

  const [token] = authHeader.split(" ");

  if (!token) {
    throw { statusCode: 401, message: "Token inválido." };
  }

  try {
    const decoded = verifyToken(token);

    return {
      userId: decoded.sub,
      email: decoded.email
    };
  } catch (error) {
    throw { statusCode: 401, message: "Token inválido ou expirado." };
  }
};

module.exports = {
  authenticate
};