const db = require("../db");

function loadMessages(req, res) {
  const messages = db.messages;
  res.render("pages/index", { title: "Mini Message Board", messages });
}

module.exports = loadMessages;
