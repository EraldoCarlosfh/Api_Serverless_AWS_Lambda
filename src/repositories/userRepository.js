const { dynamo } = require("../infra/dynamoClient");
const { TABLE_NAME } = require("../config/env");

const saveUser = async (user) => {
  await dynamo.put({
    TableName: TABLE_NAME,
    Item: user
  }).promise();
};

const findUserByEmail = async (email) => {
  const normalizedEmail = email.trim().toLowerCase();

  const result = await dynamo.query({
    TableName: TABLE_NAME,
    IndexName: "GSI1",
    KeyConditionExpression: "GSI1PK = :gsi1pk AND GSI1SK = :gsi1sk",
    ExpressionAttributeValues: {
      ":gsi1pk": `EMAIL#${normalizedEmail}`,
      ":gsi1sk": "PROFILE"
    }
  }).promise();

  return result.Items && result.Items.length > 0 ? result.Items[0] : null;
};

module.exports = {
  saveUser,
  findUserByEmail
};