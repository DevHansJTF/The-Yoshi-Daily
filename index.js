import express from "express";

const app = express();
const port = 3000;
let posts = [];
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("home.ejs", { posts });
});

app.get("/create_Post", (req, res) => {
  res.render("create_Post.ejs");
});

app.post("/create_Post", (req, res) => {
  let userContent = req.body["posts-content"];
  posts.push(userContent);

  res.redirect("/");
});

app.listen(port, () => {
  console.log(`The server is running on ${port}`);
});

app.post("/posts", (req, res) => {
  res.redirect("/");
});
