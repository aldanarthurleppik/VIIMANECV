
const express = require("express");
const path = require("path");

const app = express();

const cvAndmed = require("./data.json");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.render("index", { cv: cvAndmed });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`CV veebileht töötab: http://localhost:${PORT}`);
});
