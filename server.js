import express from "express";
import sum from "./sum.js";
const app = express();
const PORT = 8080;

app.listen(PORT, (req, res) => {
    console.log("App is listening");
});
app.get("/home", (req, res) => {
    res.json({
        name: "soumya"
    });
});

app.get("/getSum/:a/:b", (req, res) => {
    const { a, b } = req.params;
    res.json({
        ans: sum(parseInt(a), parseInt(b))
    });
});