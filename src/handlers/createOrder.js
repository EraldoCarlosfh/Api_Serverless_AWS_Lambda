const { putItem } = require("../services/dynamoService");
const { v4: uuid } = require("uuid");

exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body);

    const orderId = uuid();

    const item = {
      PK: `USER#${body.userId}`,
      SK: `ORDER#${orderId}`,
      total: body.total,
      createdAt: new Date().toISOString()
    };

    await putItem(item);

    return {
      statusCode: 201,
      body: JSON.stringify({ orderId })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};