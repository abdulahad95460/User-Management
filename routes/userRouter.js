const express = require("express");
const router = express.Router();

const User = require("../models/User");

router.get("/", async (req, res) => {
    try {
        const users = await User.find();

        res.json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.post("/user", async (req, res) => {
    try {
        const newUser = new User(req.body);

        await newUser.save();

        res.json({
            message: "User saved successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;