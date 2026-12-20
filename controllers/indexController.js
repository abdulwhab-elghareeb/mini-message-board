const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

async function loadMessages(req, res) {
  const messages = await db.getAllMessages();
  console.log(messages)
  res.render("./pages/index", {
    title: "Mini Message Board",
    messages,
    link: "/new",
  });
}

async function loadForm(req, res) {
  res.render("./pages/form", { title: "New Message", link: "/" });
}

async function addMessage(req, res) {
  const { authorName, messageText } = req.body;
  await db.addMessage(messageText, authorName);
  res.redirect("/");
}

async function openMessage(req, res) {
  const { messageId } = req.params;
  const message = await db.getMessage(Number(messageId));

  if(!message) throw new CustomNotFoundError("Message Not Found")

  res.render("./pages/message", {
    title: `${message.user}'s Message`,
    message,
    link: "/",
  });
}

module.exports = { loadMessages, loadForm, addMessage, openMessage };
