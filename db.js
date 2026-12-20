const getFormattedDate = require("./helpers/formatDate");

const messages = [
  {
    id: 1,
    text: "Hey, how is your day going?",
    user: "Me",
    added: getFormattedDate(),
  },
  {
    id: 2,
    text: "Yay, a sample message",
    user: "John",
    added: getFormattedDate(),
  },
];

const addMessage = (text, user) =>
  messages.push({
    text,
    user,
    added: getFormattedDate(),
    id: messages.length + 1,
  });

const getMessage = (id) => messages.find((ms) => ms.id === id);

module.exports = { messages, addMessage, getMessage };
