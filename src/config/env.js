const TABLE_NAME = process.env.TABLE_NAME;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";

if (!TABLE_NAME) {
  throw new Error("A variável de ambiente TABLE_NAME não foi configurada.");
}

if (!JWT_SECRET) {
  throw new Error("A variável de ambiente JWT_SECRET não foi configurada.");
}

module.exports = {
  TABLE_NAME,
  JWT_SECRET,
  JWT_EXPIRES_IN
};