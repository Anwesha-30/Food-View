const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function registration(req, res) {
    const { fullName, email, password } = req.body;

    const isUserAlreadyExists = await userModel.findOne({ email });

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashedPassword
    });

    const token = jwt.sign(
        { id: user._id },
        "secretkey", // 🔐 use env variable in real app
        { expiresIn: "1d" }
    );

    res.cookie("token", token); // 🍪 store token in cookie

    res.status(201).json({
        message: "User registered successfully",
        user,
        token
    });
}

module.exports = { registration };