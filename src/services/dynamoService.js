const AWS = require("aws-sdk");

const dynamo = new AWS.DynamoDB.DocumentClient();

const putItem = async (item) => {
  await dynamo.put({
    TableName: process.env.TABLE_NAME,
    Item: item
  }).promise();
};

const queryItems = async (pk) => {
  const result = await dynamo.query({
    TableName: process.env.TABLE_NAME,
    KeyConditionExpression: "PK = :pk",
    ExpressionAttributeValues: {
      ":pk": pk
    }
  }).promise();

  return result.Items;
};

const queryByDate = async (pk, start, end) => {
  const result = await dynamo.query({
    TableName: process.env.TABLE_NAME,
    KeyConditionExpression: "PK = :pk AND SK BETWEEN :start AND :end",
    ExpressionAttributeValues: {
      ":pk": pk,
      ":start": `ORDER#${start}`,
      ":end": `ORDER#${end}`
    }
  }).promise();

  return result.Items;
};

module.exports = {
  putItem,
  queryItems,
  queryByDate
};