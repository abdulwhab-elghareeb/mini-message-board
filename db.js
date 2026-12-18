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

const addMessage = (text, user, added) =>
  messages.push({ text, user, added, id: messages.length + 1 });

const getMessage = (id) => messages.find((ms) => ms.id === id);

module.exports = { messages, addMessage, getMessage };
