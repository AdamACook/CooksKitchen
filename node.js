const express = require("express");
const app = express();
app.use(express.json());
const fs = require("fs");
const port = 8000;

app.use("/js", express.static("./public/js"));
app.use("/css", express.static("./public/css"));
app.use("/img", express.static("./public/img"));
app.use("/fonts", express.static("./public/fonts"));
app.use("/css", express.static("node_modules/bootstrap/dist/css"));
app.use("/js", express.static("node_modules/bootstrap/dist/js"));


app.get("/", function (req, res) {
    let doc = fs.readFileSync("./app/html/index.html", "utf8");
    res.send(doc);
});

app.get("/documentation", function (req, res) {
    let doc = fs.readFileSync("./app/html/documentation.html", "utf8");
    res.send(doc);
});

app.get("/skeleton", function (req, res) {
    let doc = fs.readFileSync("./app/html/skeleton.html", "utf8");
    res.send(doc);
});

app.use(function (req, res, next) {
    res.status(404).send("<html><head><title>Page not found!</title></head><body><p>Nothing here.</p></body></html>");
});

app.listen(port, function () {
    console.log("Cook's Kitchen listening on port " + port + "!");
});
