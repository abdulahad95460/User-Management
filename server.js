
const express = require("express");

const mongoose = require("mongoose");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/user-management")
    .then(() => console.log("MongoDB connected successfully"))
    .catch((err) => console.log(err));


app.use(express.json());

let demoData = null;

app.get("/", (req, res) => {
    res.send("User API is running");
});
app.post("/user", (req, res) => {

     demoData = req.body;
    res.json({
        message : "data received",
        data : demoData
        });
});

app.put("/user", (req, res) => {

    demoData = req.body;

    res.json({
        message: "Data updated successfully",
        data: demoData
    });

});


app.delete("/user", (req, res) => {

    demoData = null;

    res.json({
        message: "User deleted successfully"
    });

});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


