const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user"); // IMPORTANT: capital U

const router = express.Router();
const SECRET = process.env.JWT_SECRET;

// REGISTER
router.post("/register", async (req, res) => {
  const { username, password, role } = req.body;
  try {
    const u = username?.toLowerCase().trim();
    if (!u || !password) return res.status(400).json({ message: "username and password required" });

    const existing = await User.findOne({ username: u });
    if (existing) return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username: u, password: hashed, role: role || "user" });
    res.status(201).json({ id: user._id, username: user.username, role: user.role });
  } catch {
    res.status(500).json({ message: "Registration failed" });
  }
});

// LOGIN -> returns JWT token
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const u = username?.toLowerCase().trim();
  if (!u || !password) return res.status(400).json({ message: "username and password required" });

  const user = await User.findOne({ username: u });
  if (!user) return res.status(400).json({ message: "User not found" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: "Invalid password" });

  const token = jwt.sign(
    { id: user._id, role: user.role, username: user.username },
    SECRET,
    { expiresIn: "1h" }
  );
  res.json({ token, role: user.role, username: user.username });
});

module.exports = router;
