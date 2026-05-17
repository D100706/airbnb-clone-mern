const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

/* =========================
   REGISTER
========================= */

router.post("/register", async(req, res) => {
    try {
        // CHECK EMAIL
        const existingUser = await User.findOne({
            email: req.body.email,
        });

        if (existingUser) {
            return res.status(400).json("User already exists");
        }

        // HASH PASSWORD
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        // CREATE USER
        const newUser = new User({
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword,
        });

        await newUser.save();

        res.status(201).json({
            message: "User Registered Successfully",
        });
    } catch (error) {
        res.status(500).json(error);
    }
});

/* =========================
   LOGIN
========================= */

router.post("/login", async(req, res) => {
    try {
        // FIND USER
        const user = await User.findOne({
            email: req.body.email,
        });

        if (!user) {
            return res.status(404).json("User not found");
        }

        // CHECK PASSWORD
        const isPasswordCorrect = await bcrypt.compare(
            req.body.password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(400).json("Invalid Password");
        }

        // CREATE TOKEN
        const token = jwt.sign({ id: user._id },
            process.env.JWT_SECRET, { expiresIn: "7d" }
        );

        // RESPONSE
        res.status(200).json({
            token,
            user,
        });
    } catch (error) {
        res.status(500).json(error);
    }
});

module.exports = router;