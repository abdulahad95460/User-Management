
const express = require("express");

const app = express();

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


