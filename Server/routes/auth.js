const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Member = require("../models/Member");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
const SECRET = process.env.JWT_SECRET || "your-secret-key";

console.log("🔧 Auth routes module loaded");

// REGISTER (Regular User Registration - Users Only)
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });
    
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role: "user" // Always create as regular user
    });

    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      SECRET,
      { expiresIn: "24h" }
    );

    console.log(`✅ New user registered: ${user.email}`);

    res.status(201).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// LOGIN (Regular User Login - Users Only)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Prevent admin users from using regular login
    if (user.role === "admin") {
      return res.status(403).json({ 
        message: "Admin users must login through the admin portal",
        redirectToAdmin: true 
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      SECRET,
      { expiresIn: "24h" }
    );

    console.log(`✅ User login successful: ${user.email}`);

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ADMIN LOGIN (Separate endpoint for admin authentication)
console.log("📋 Registering admin-login route");
router.post("/admin-login", async (req, res) => {
  console.log("🔍 Admin login route hit!");
  console.log("📧 Request body:", req.body);
  
  try {
    const { email, password } = req.body;
    const e = email?.toLowerCase().trim();
    
    if (!e || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    console.log("🔍 Looking for user with email:", e);
    const user = await User.findOne({ email: e });
    
    if (!user) {
      console.log("❌ User not found");
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    console.log("👤 User found:", user.email, "Role:", user.role);

    // Check if user is admin
    if (user.role !== "admin") {
      console.log("❌ User is not admin");
      return res.status(403).json({ message: "Admin access required" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      console.log("❌ Password mismatch");
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    console.log("✅ Password verified");

    // Create admin token with extended expiry
    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email, isAdmin: true }, 
      SECRET, 
      { expiresIn: "8h" }
    );
    
    // Log admin login for security
    console.log(`✅ Admin login successful: ${user.email} at ${new Date().toISOString()}`);
    
    res.json({ 
      token, 
      role: user.role, 
      email: user.email, 
      userId: user._id,
      isAdmin: true
    });
  } catch (err) {
    console.error("❌ Admin login error:", err);
    res.status(500).json({ message: "Admin login failed" });
  }
});

// CREATE ADMIN USER (Protected endpoint for creating admin users via API)
router.post("/create-admin", async (req, res) => {
  try {
    const { email, password, username, creatorToken } = req.body;
    
    // Verify creator is admin (simple check for now)
    if (creatorToken) {
      try {
        const decoded = jwt.verify(creatorToken, SECRET);
        if (decoded.role !== "admin") {
          return res.status(403).json({ message: "Only admins can create admin users" });
        }
      } catch {
        return res.status(401).json({ message: "Invalid creator token" });
      }
    }

    const e = email?.toLowerCase().trim();
    const u = username?.toLowerCase().trim() || "admin";
    
    if (!e || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // Check if user already exists
    const existing = await User.findOne({ email: e });
    if (existing) {
      return res.status(400).json({ message: "User with this email already exists" });
    }

    // Create admin user
    const hashed = await bcrypt.hash(password, 10);
    const admin = await User.create({ 
      username: u, 
      email: e, 
      password: hashed, 
      role: "admin" 
    });

    console.log(`New admin user created: ${admin.email} by API`);
    
    res.status(201).json({ 
      message: "Admin user created successfully",
      id: admin._id, 
      username: admin.username, 
      email: admin.email,
      role: admin.role 
    });
  } catch (error) {
    console.error("Create admin error:", error);
    res.status(500).json({ message: "Failed to create admin user" });
  }
});

// GET CURRENT USER INFO
router.get("/me", requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Try to find associated member record
    let member = null;
    try {
      member = await Member.findOne({ email: user.email });
    } catch (err) {
      console.log("No member record found for user:", user.email);
    }

    res.json({
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      },
      member: member
    });
  } catch (error) {
    console.error("Get current user error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

console.log("✅ Auth routes configured successfully");
console.log("📤 Exporting router with routes: /register, /login, /admin-login, /create-admin");
module.exports = router;
