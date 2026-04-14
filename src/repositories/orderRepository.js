const { dynamo } = require("../infra/dynamoClient");
const { TABLE_NAME } = require("../config/env");

const saveOrder = async (item) => {
  await dynamo.put({
    TableName: TABLE_NAME,
    Item: item
  }).promise();
};

const findAllOrdersByUserId = async (userId) => {
  const result = await dynamo.query({
    TableName: TABLE_NAME,
    KeyConditionExpression: "PK = :pk AND begins_with(SK, :sk)",
    ExpressionAttributeValues: {
      ":pk": `USER#${userId}`,
      ":sk": "ORDER#"
    }
  }).promise();

  return result.Items || [];
};

const findById = async ({ userId, orderId }) => {
  const result = await dynamo.get({
    TableName: TABLE_NAME,
    Key: {
      PK: `USER#${userId}`,
      SK: `ORDER#${orderId}`
    }
  }).promise();

  return result.Item || null;
};

const updateOrder = async ({ userId, orderId, total, status }) => {
  const updatedAt = new Date().toISOString();

  const expressionNames = {
    "#updatedAt": "updatedAt"
  };

  const expressionValues = {
    ":updatedAt": updatedAt
  };

  let updateExpression = "SET #updatedAt = :updatedAt";

  if (total !== undefined) {
    expressionNames["#total"] = "total";
    expressionValues[":total"] = Number(total);
    updateExpression += ", #total = :total";
  }

  if (status !== undefined) {
    expressionNames["#status"] = "status";
    expressionValues[":status"] = status;
    updateExpression += ", #status = :status";
  }

  const result = await dynamo.update({
    TableName: TABLE_NAME,
    Key: {
      PK: `USER#${userId}`,
      SK: `ORDER#${orderId}`
    },
    UpdateExpression: updateExpression,
    ExpressionAttributeNames: expressionNames,
    ExpressionAttributeValues: expressionValues,
    ConditionExpression: "attribute_exists(PK) AND attribute_exists(SK)",
    ReturnValues: "ALL_NEW"
  }).promise();

  return result.Attributes;
};

const deleteOrder = async ({ userId, orderId }) => {
  await dynamo.delete({
    TableName: TABLE_NAME,
    Key: {
      PK: `USER#${userId}`,
      SK: `ORDER#${orderId}`
    },
    ConditionExpression: "attribute_exists(PK) AND attribute_exists(SK)"
  }).promise();
};

module.exports = {
  saveOrder,
  findAllOrdersByUserId,
  findById,
  updateOrder,
  deleteOrder
};