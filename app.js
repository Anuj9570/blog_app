import express from "express";
import bodyparser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyparser.urlencoded({extended : true}));

const posts=[];

app.get("/", (req, res) => {
  res.render("index.ejs",{ posts });
});

app.post("/create",(req,res) => {
  const{title,content} = req.body;
  posts.push({title,content});
  res.redirect("/");
})

app.get("/edit/:index", (req, res) => {
  const index = req.params.index;
  res.render("edit.ejs", {
    post: posts[index],
    index: index
  });
});

app.post("/edit/:index", (req, res) => {
  const index = req.params.index;
  const { title, content } = req.body;
  posts[index] = { title, content };
  res.redirect("/");
});

app.post("/delete/:index", (req, res) => {
  const index = req.params.index;
  posts.splice(index, 1);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

