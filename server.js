
const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("User API is running");
});
app.post("/user", (req, res) => {

    const demoData = req.body;
    res.json({
        message : "data received",
        data : demoData
        });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


