
const express = require("express");

const mongoose = require("mongoose");

const User = require("./models/User");

const userRoutes = require("./routes/userRouter");

const app = express();

app.use(express.json());

app.use(userRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/user-management")
    .then(() => console.log("MongoDB connected successfully"))
    .catch((err) => console.log(err));


const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


