const axios = require("axios");

async function testRegularLogin() {
  try {
    console.log("🧪 Testing regular login API...\n");

    // Test regular login endpoint
    const response = await axios.post("http://localhost:5000/api/auth/login", {
      email: "admin@gmail.com",
      password: "admin"
    });

    console.log("✅ Regular login successful!");
    console.log("📊 Response:", response.data);

  } catch (error) {
    console.error("❌ Regular login test failed:", error.response?.data || error.message);
  }
}

testRegularLogin();
