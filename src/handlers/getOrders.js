const { queryItems, queryByDate } = require("../services/dynamoService");

exports.handler = async (event) => {
  try {
    const { userId, startDate, endDate } = event.queryStringParameters || {};

    if (!userId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "userId é obrigatório" })
      };
    }

    const pk = `USER#${userId}`;

    let orders;

    if (startDate && endDate) {
      orders = await queryByDate(pk, startDate, endDate);
    } else {
      orders = await queryItems(pk);
    }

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