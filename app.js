const path = require("node:path");
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;
const indexRouter = require("./routes/indexRouter");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "/public")));
app.set("view engine", "ejs");

app.use("/", indexRouter);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).render("./pages/error", {
    title: err.name,
    message: err.message,
    link: "/",
  });
});

app.get("/{*splat}", (req, res) => {
  res.status(404).render("./pages/error.ejs", {
    title: "Not Found",
    link: "/",
    message: "This route doesn't exist",
  });
});

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Server is listening on port: ${PORT}`);
});
