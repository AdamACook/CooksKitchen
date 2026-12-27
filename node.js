const express = require("express");
const app = express();
const fs = require("fs");
const port = 8000;
const path = require('path');
const ejs = require('ejs');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'app', 'views'));

app.use("/js", express.static("./public/js"));
app.use("/css", express.static("./public/css"));
app.use("/img", express.static("./public/img"));
app.use("/fonts", express.static("./public/fonts"));
app.use("/css", express.static("node_modules/bootstrap/dist/css"));
app.use("/js", express.static("node_modules/bootstrap/dist/js"));
app.use(express.json());

app.get("/", function (req, res) {
    res.render('index', { title: 'EJS Example', message: 'Hello World' });
});

app.get("/documentation", function (req, res) {
    let doc = fs.readFileSync("./app/views/documentation.ejs", "utf8");
    res.send(doc);
});

/* app.get("/skeleton", function (req, res) {
    let doc = fs.readFileSync("./app/views/skeleton.ejs", "utf8");
    res.send(doc);
}); */

app.get('/skeleton', (req, res) => {
    res.render('skeleton');
});

app.use(function (req, res, next) {
    res.status(404).send("<html><head><title>Page not found!</title></head><body><p>Nothing here.</p></body></html>");
});

app.listen(port, function () {
    console.log("Cook's Kitchen listening on port " + port + "!");
});
