const { Router } = require("express");
const {
  loadMessages,
  loadForm,
  addMessage,
} = require("../controllers/indexController");

const indexRouter = Router();
indexRouter.get("/", loadMessages);
indexRouter.get("/new", loadForm);
indexRouter.post("/new", addMessage);

module.exports = indexRouter;
