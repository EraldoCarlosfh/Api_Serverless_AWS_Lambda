const TABLE_NAME = process.env.TABLE_NAME;

if (!TABLE_NAME) {
  throw new Error("A variável de ambiente TABLE_NAME não foi configurada.");
}

module.exports = {
  TABLE_NAME
};