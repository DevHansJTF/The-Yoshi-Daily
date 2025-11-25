import express from "express";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.get("/", (req, res) => {
  res.render("home.ejs");
});

app.get("/create_Post", (req, res) => {
  res.render("create_Post.ejs");
});

app.listen(port, () => {
  console.log(`The server is running on ${port}`);
});
