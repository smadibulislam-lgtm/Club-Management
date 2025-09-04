const mongoose = require("mongoose");
require("dotenv").config();

const User = require("../models/User");

async function cleanupOldAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/club-management");
    console.log("Connected to MongoDB");

    // Remove the old admin user
    const oldAdmin = await User.findOneAndDelete({ email: "admin@clubmanagement.com" });
    
    if (oldAdmin) {
      console.log("✅ Old admin user removed:", oldAdmin.email);
    } else {
      console.log("ℹ️  Old admin user not found");
    }

    // Verify only the new admin exists
    const remainingAdmins = await User.find({ role: "admin" });
    console.log(`\n👥 Remaining admin users: ${remainingAdmins.length}`);
    remainingAdmins.forEach((user, index) => {
      console.log(`${index + 1}. ${user.email} (${user.username})`);
    });

  } catch (error) {
    console.error("❌ Error cleaning up:", error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

cleanupOldAdmin();
