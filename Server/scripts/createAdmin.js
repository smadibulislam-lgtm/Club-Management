// scripts/createAdmin.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const User = require("../models/User");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Admin credentials
    const adminUsername = "admin";
    const adminEmail = "admin@clubmanagement.com";
    const adminPassword = "admin123";
    
    // Check if admin already exists
    const existingAdmin = await User.findOne({ $or: [{ username: adminUsername }, { email: adminEmail }] });
    if (existingAdmin) {
      console.log("🎯 Admin account already exists!");
      console.log("Email: admin@clubmanagement.com");
      console.log("Password: admin123");
      console.log("Role: admin");
      process.exit(0);
    }
    
    // Hash password and create admin
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    const admin = await User.create({
      username: adminUsername,
      email: adminEmail,
      password: hashedPassword,
      role: "admin"
    });
    
    console.log("✅ Admin account created successfully!");
    console.log("🔑 Login credentials:");
    console.log("Email: admin@clubmanagement.com");
    console.log("Password: admin123");
    console.log("Role: admin");
    
    process.exit(0);
  } catch (e) {
    console.error("❌ Error creating admin:", e.message);
    process.exit(1);
  }
})();
