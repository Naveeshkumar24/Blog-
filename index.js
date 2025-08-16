import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
let posts = [];

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// Home - only show titles
app.get("/", (req, res) => {
  res.render("index.ejs", { posts });
});

// Create form page
app.get("/create", (req, res) => {
  res.render("create.ejs");
});

// Create new post
app.post("/create", (req, res) => {
  const { title, author, content } = req.body;
  const newPost = {
    id: Date.now(),
    title,
    author,
    content,
    date: new Date().toLocaleDateString()
  };
  posts.push(newPost);
  res.redirect("/");
});

// View single post
app.get("/post/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  if (post) {
    res.render("post.ejs", { post });
  } else {
    res.status(404).send("Post not found");
  }
});

// Delete post
app.post("/delete/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  posts = posts.filter(post => post.id !== postId);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
