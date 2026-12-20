const { body, validationResult, matchedData } = require("express-validator");
const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

const lengthErr = (min, max) => `must be between ${min} and ${max} characters.`;

const validateMessage = [
  body("authorName")
    .trim()
    .isAlpha()
    .withMessage("Author name must only contain letters.")
    .isLength({ min: 1, max: 50 })
    .withMessage(`Author name ${lengthErr(1, 50)}`),
  body("messageContent")
    .trim()
    .isLength({ min: 1, max: 300 })
    .withMessage(`Message Content ${lengthErr(1, 300)}`),
];

async function loadMessagesGet(req, res) {
  const messages = await db.getAllMessages();
  res.render("./pages/index", {
    title: "Mini Message Board",
    messages,
    link: "/new",
  });
}

async function addMessageGet(req, res) {
  res.render("./pages/form", { title: "New Message", link: "/" });
}

const addMessagePost = [
  validateMessage,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("./pages/form", {
        title: "New Message",
        link: "/",
        errors: errors.array(),
      });
    }

    const { authorName, messageContent } = matchedData(req);
    await db.addMessage(messageContent, authorName);
    res.redirect("/");
  },
];

async function openMessageGet(req, res) {
  const { messageId } = req.params;
  if (!parseInt(messageId)) throw new TypeError("Expected valid number after '/message'");
  const message = await db.getMessage(parseInt(messageId));

  if (!message) throw new CustomNotFoundError("Message Not Found");

  res.render("./pages/message", {
    title: `${message.author}'s Message`,
    message,
    link: "/",
  });
}

module.exports = {
  loadMessagesGet,
  addMessageGet,
  addMessagePost,
  openMessageGet,
};
