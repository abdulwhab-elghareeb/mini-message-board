const { Router } = require("express");
const loadMessages = require("../controllers/indexController");

const indexRouter = Router();
indexRouter.get("/", loadMessages);


module.exports = indexRouter