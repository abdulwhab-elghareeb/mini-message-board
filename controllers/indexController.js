const db = require("../db");

function loadMessages(req, res) {
  const messages = db.messages;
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
  db.addMessage(messageText, authorName, new Date());
  res.redirect("/");
}

function openMessage(req, res) {
  const { messageId } = req.params;
  const message = db.getMessage(Number(messageId));
  message;
  res.render("./pages/message", {
    title: `Message ${messageId}`,
    message,
    link: "/",
  });
}

module.exports = { loadMessages, loadForm, addMessage, openMessage };
