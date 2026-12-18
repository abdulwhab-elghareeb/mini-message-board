const path = require("node:path");
const express = require("express");

const app = express();
const PORT = 3000;
const indexRouter = require("./routes/indexRouter");

app.use(express.static(path.join(__dirname, "/public")));
app.set("view engine", "ejs");

app.use("/", indexRouter);
// app.use("/new", newMessageRouter);

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Server is listening at port: ${PORT}`);
});
