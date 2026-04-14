const { v4: uuid } = require("uuid");
const userRepository = require("../repositories/userRepository");
const { hashPassword } = require("./passwordService");

const createUser = async ({ name, email, document, phone, password, dateOfBirth }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedDocument = document.replace(/\D/g, "");
  const normalizedPhone = phone.replace(/\D/g, "");

  const existingUser = await userRepository.findUserByEmail(normalizedEmail);

  if (existingUser) {
    const error = new Error("Email já cadastrado.");
    error.statusCode = 409;
    throw error;
  }

  const userId = uuid();
  const createdAt = new Date().toISOString();
  const passwordHash = await hashPassword(password);

  const user = {
    PK: `USER#${userId}`,
    SK: "PROFILE",
    userId,
    name: name.trim(),
    email: normalizedEmail,
    document: normalizedDocument,
    phone: normalizedPhone,
    passwordHash,
    dateOfBirth,
    createdAt,
    GSI1PK: `EMAIL#${normalizedEmail}`,
    GSI1SK: "PROFILE"
  };

  await userRepository.saveUser(user);

  return {
    userId,
    name: user.name,
    email: user.email,
    document: user.document,
    phone: user.phone,
    dateOfBirth: user.dateOfBirth,
    createdAt: user.createdAt
  };
};

module.exports = {
  createUser
};