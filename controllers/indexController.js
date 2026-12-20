const db = require("../db");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

function loadMessages(req, res) {
  const messages = db.getAllMessages();
  res.render("./pages/index", {
    title: "Mini Message Board",
    messages,
    link: "/new",
  });
}

function loadForm(req, res) {
  res.render("./pages/form", { title: "New Message", link: "/" });
}

function addMessage(req, res) {
  const { authorName, messageText } = req.body;
  db.addMessage(messageText, authorName);
  res.redirect("/");
}

function openMessage(req, res) {
  const { messageId } = req.params;
  const message = db.getMessage(Number(messageId));

  if(!message) throw new CustomNotFoundError("Message Not Found")

  res.render("./pages/message", {
    title: `${message.user}'s Message`,
    message,
    link: "/",
  });
}

module.exports = { loadMessages, loadForm, addMessage, openMessage };
