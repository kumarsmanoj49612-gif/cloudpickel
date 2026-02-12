const express = require("express");
const cors = require("cors");

const studentRoute = require("./routes/studentRoute");
const Student = require("./models/Student");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/hello", (req, res) => {
    res.send("Welcome to the Student Management API");
});

app.use("/api/Student", studentRoute);

app.use(( req, res) => {
    res.status(401).send({ message: "API not working" });
});
module.exports = app;