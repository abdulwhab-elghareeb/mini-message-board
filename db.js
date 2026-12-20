const { getFormattedDate, convertToLocal } = require("./helpers/formatDate");

const messages = [
  {
    id: 1,
    text: "Hey, how is your day going?",
    user: "Me",
    added: new Date(),
  },
  {
    id: 2,
    text: "Yay, a sample message",
    user: "John",
    added: new Date(),
  },
];

const addMessage = (text, user) =>
  messages.push({
    text,
    user,
    added: new Date(),
    id: messages.length + 1,
  });

const getMessage = (id) => {
  const message = messages.find((ms) => ms.id === id);
  return { ...message, added: getFormattedDate(convertToLocal(message.added)) };
};

const getAllMessages = () => {
  return messages.map((message) => ({
    ...message,
    added: getFormattedDate(convertToLocal(message.added)),
  }));
};

module.exports = { getAllMessages, addMessage, getMessage };
