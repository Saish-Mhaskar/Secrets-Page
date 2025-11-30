import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static("public"));

app.get("/", function (req, res) {
    res.sendFile(__dirname + "/public/index.html");
});

app.post("/check", function (req, res) {
    const enteredPassword = req.body.password;
    const correctPassword = "iloveprogramming";

    if (correctPassword === enteredPassword) {
        res.sendFile(__dirname + "/public/secret.html");
    }

    else {
        res.sendFile(__dirname + "/public/index.html");
    }
});

app.listen(port, function () {
    console.log(`Server running on port ${port}`)
})
