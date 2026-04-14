const { dynamo } = require("../infra/dynamoClient");
const { TABLE_NAME } = require("../config/env");

const saveUser = async (user) => {
  await dynamo.put({
    TableName: TABLE_NAME,
    Item: user
  }).promise();
};

module.exports = {
  saveUser
};