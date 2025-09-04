const mongoose = require("mongoose");
const axios = require("axios");
require("dotenv").config();

async function testAdminLogin() {
  try {
    console.log("🧪 Testing Admin Login API...\n");

    // Test admin login
    const loginResponse = await axios.post("http://localhost:5000/api/auth/admin-login", {
      email: "admin@gmail.com",
      password: "admin"
    });

    console.log("✅ Admin login successful!");
    console.log("📊 Response data:");
    console.log("  - Token received:", loginResponse.data.token ? "✅ YES" : "❌ NO");
    console.log("  - Role:", loginResponse.data.role);
    console.log("  - Email:", loginResponse.data.email);
    console.log("  - User ID:", loginResponse.data.userId);
    console.log("  - Is Admin:", loginResponse.data.isAdmin);

    // Test with wrong credentials
    try {
      await axios.post("http://localhost:5000/api/auth/admin-login", {
        email: "admin@gmail.com",
        password: "wrongpassword"
      });
      console.log("❌ Security issue: Wrong password accepted!");
    } catch (error) {
      console.log("✅ Security check passed: Wrong password rejected");
    }

    // Test regular user trying admin login
    try {
      await axios.post("http://localhost:5000/api/auth/admin-login", {
        email: "user@gmail.com",
        password: "userpass"
      });
      console.log("❌ Security issue: Non-admin user can access admin login!");
    } catch (error) {
      console.log("✅ Security check passed: Non-admin user rejected");
    }

    console.log("\n🎉 All tests completed successfully!");

  } catch (error) {
    console.error("❌ Test failed:", error.response?.data || error.message);
  }
}

testAdminLogin();
