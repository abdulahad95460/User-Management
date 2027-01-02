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


router.put("/user/:id", async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User updated successfully",
            data: updatedUser
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


router.delete("/user/:id", async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User deleted successfully",
            data: deletedUser
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;