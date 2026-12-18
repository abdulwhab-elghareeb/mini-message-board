const db = require("../db");

function loadMessages(req, res) {
  const messages = db.messages;
  res.render("index", { title: "Mini Message Board", messages, link: "/new" });
}

function loadForm(req, res) {
  res.render("form", { title: "New Message", link: "/" });
}

function addMessage(req, res) {
  const { authorName, messageText } = req.body;
  db.addMessage(messageText, authorName, new Date());
  res.redirect("/");
}

module.exports = { loadMessages, loadForm, addMessage };
