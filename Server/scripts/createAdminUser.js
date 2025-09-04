const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("../models/User");

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/club-management");
    console.log("Connected to MongoDB");

    // Check if the specific admin already exists
    const adminEmail = "admin@gmail.com";
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      console.log("Admin user already exists:", existingAdmin.email);
      
      // Update password if needed
      const adminPassword = "admin";
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await User.findByIdAndUpdate(existingAdmin._id, { password: hashedPassword });
      console.log("✅ Admin password updated!");
      console.log("📧 Email:", adminEmail);
      console.log("🔑 Password:", adminPassword);
      process.exit(0);
    }

    // Create new admin user with specified credentials
    const adminPassword = "admin";
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    const admin = await User.create({
      username: "admin",
      email: adminEmail,
      password: hashedPassword,
      role: "admin"
    });

    console.log("✅ Admin user created successfully!");
    console.log("📧 Email:", adminEmail);
    console.log("🔑 Password:", adminPassword);
    console.log("🆔 User ID:", admin._id);

  } catch (error) {
    console.error("❌ Error creating admin:", error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

createAdmin();
