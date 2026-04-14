const { dynamo } = require("../infra/dynamoClient");
const { TABLE_NAME } = require("../config/env");

const save = async (item) => {
  await dynamo.put({
    TableName: TABLE_NAME,
    Item: item
  }).promise();
};

const findByUserId = async (userId) => {
  const pk = `USER#${userId}`;

  const result = await dynamo.query({
    TableName: TABLE_NAME,
    KeyConditionExpression: "PK = :pk",
    ExpressionAttributeValues: {
      ":pk": pk
    }
  }).promise();

  return result.Items || [];
};

module.exports = {
  save,
  findByUserId
};