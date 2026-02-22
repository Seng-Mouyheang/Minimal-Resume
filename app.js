const express = require("express");
const { engine } = require("express-handlebars");
const path = require("path");
const data = require("./model/data");

const app = express();
const port = process.env.PORT || 3000;

app.disable("x-powered-by");

app.engine(
  "handlebars",
  engine({
    defaultLayout: "main",
    extname: ".handlebars",
    partialsDir: ["views/partials/"],
    helpers: {
      section: function (name, options) {
        if (!this._sections) this._sections = {};
        this._sections[name] = options.fn(this);
        return null;
      },
    },
  }),
);

app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "/views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  try {
    res.render("home", data.home);
  } catch (error) {
    console.error("Error rendering home page:", error);
    res.status(500).send("Error rendering page");
  }
});

app.get("/about", (req, res) => {
  try {
    res.render("about", data.about);
  } catch (error) {
    console.error("Error rendering about page:", error);
    res.status(500).send("Error rendering page");
  }
});

app.get("/skill", (req, res) => {
  try {
    res.render("skill", { skill: data.skill });
  } catch (error) {
    console.error("Error rendering skill page:", error);
    res.status(500).send("Error rendering page");
  }
});

app.get("/project", (req, res) => {
  try {
    res.render("project", { projects: data.projects });
  } catch (error) {
    console.error("Error rendering project page:", error);
    res.status(500).send("Error rendering page");
  }
});

app.get("/contact", (req, res) => {
  try {
    res.render("contact");
  } catch (error) {
    console.error("Error rendering contact page:", error);
    res.status(500).send("Error rendering page");
  }
});

app.use((req, res) => {
  res.status(404).render("404");
});

app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).render("500");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
