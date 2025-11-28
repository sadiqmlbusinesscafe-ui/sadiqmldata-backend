const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.json({ status: "error", msg: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({ name, email, password: hashed });
    res.json({ status: "success", user });
  } catch (err) {
    res.json({ status: "error", msg: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.json({ status: "error", msg: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ status: "error", msg: "Incorrect password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.json({ status: "success", token, user });
  } catch (err) {
    res.json({ status: "error", msg: err.message });
  }
});

module.exports = router;