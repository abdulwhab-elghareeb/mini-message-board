const { Router } = require("express");
const {
  loadMessagesGet,
  addMessageGet,
  addMessagePost,
  openMessageGet,
} = require("../controllers/indexController");
const indexRouter = Router();

indexRouter.get("/", loadMessagesGet);
indexRouter.get("/new", addMessageGet);
indexRouter.post("/new", addMessagePost);
indexRouter.get("/message:messageId", openMessageGet);

module.exports = indexRouter;
