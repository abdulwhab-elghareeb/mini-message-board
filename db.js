const messages = [
  {
    text: "Hey, how is your day going?",
    user: "Me",
    added: new Date(),
  },
  {
    text: "Yay, a sample message",
    user: "John",
    added: new Date(),
  },
];

const addMessage = (text, user, added) => messages.push({ text, user, added });
module.exports = { messages, addMessage };
