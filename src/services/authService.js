const userRepository = require("../repositories/userRepository");
const { comparePassword } = require("./passwordService");
const { generateToken } = require("./tokenService");

const login = async ({ email, password }) => {
  const user = await userRepository.findUserByEmail(email);

  if (!user) {
    const error = new Error("Email ou senha inválidos.");
    error.statusCode = 401;
    throw error;
  }

  const passwordMatches = await comparePassword(password, user.passwordHash);

  if (!passwordMatches) {
    const error = new Error("Email ou senha inválidos.");
    error.statusCode = 401;
    throw error;
  }

  const token = generateToken({
    sub: user.userId,
    email: user.email
  });

  return {
    accessToken: token,
    tokenType: "Bearer",
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    user: {
      userId: user.userId,
      name: user.name,
      email: user.email,
      document: user.document,
      phone: user.phone,
      dateOfBirth: user.dateOfBirth
    }
  };
};

module.exports = {
  login
};