// Simple test to directly verify admin-login route
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors({ origin: ["http://localhost:3000"] }));
app.use(express.json());

// Test admin-login route directly
app.post("/api/auth/admin-login", (req, res) => {
  console.log("🎯 Direct admin-login route hit!");
  console.log("📧 Request body:", req.body);
  
  res.json({ 
    message: "Admin login route working",
    body: req.body,
    success: true
  });
});

app.listen(5001, () => {
  console.log("✅ Test server running on port 5001");
  console.log("🔍 Test with: curl -X POST http://localhost:5001/api/auth/admin-login -H 'Content-Type: application/json' -d '{\"test\":\"data\"}'");
});
