const { Router } = require("express");
const {
  loadMessages,
  loadForm,
  addMessage,
  openMessage,
} = require("../controllers/indexController");
const indexRouter = Router();

indexRouter.get("/", loadMessages);
indexRouter.get("/new", loadForm);
indexRouter.post("/new", addMessage);
indexRouter.get("/message:messageId", openMessage);

module.exports = indexRouter;
