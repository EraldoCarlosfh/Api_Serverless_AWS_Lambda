const { queryItems } = require("../services/dynamoService");

exports.handler = async (event) => {
  try {
    const userId = event.queryStringParameters?.userId;

    if (!userId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "userId é obrigatório" })
      };
    }

    const pk = `USER#${userId}`;

    const orders = await queryItems(pk);

    return {
      statusCode: 200,
      body: JSON.stringify(orders)
    };

  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};