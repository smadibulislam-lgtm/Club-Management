require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

app.use(cors({ origin: ["http://localhost:3000", "http://localhost:3001"] })); // allow your React app
app.use(express.json()); // IMPORTANT: parse JSON bodies

// Add request logging middleware
app.use((req, res, next) => {
  console.log(`🌐 ${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

// Debug middleware to log all requests
app.use((req, res, next) => {
  console.log(`📥 ${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

// Serve uploaded files statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const memberRoutes = require("./routes/memberRoutes"); // for member operations
const authRoutes = require("./routes/auth");  // for login/logout/signup
const clubRoutes = require("./routes/clubs");
const deptRoutes = require("./routes/departments");
const positionRoutes = require("./routes/positions");
const eventRoutes = require("./routes/events");
const statsRoutes = require("./routes/stats");
const slotRoutes = require("./routes/slots");

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/clubdb", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB connection error:", err));

// Routes
app.get("/", (req, res) => {
  res.send("API is working!");
});

app.use("/api/members", memberRoutes); // Member routes
console.log("🔧 Mounting auth routes at /api/auth");
app.use("/api/auth", authRoutes);      // Auth routes (login, logout, create account)
console.log("✅ Auth routes mounted");
app.use("/api/clubs", clubRoutes);
app.use("/api/departments", deptRoutes);
app.use("/api/positions", positionRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/slots", slotRoutes);
app.use("/api/settings", require("./routes/settings"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
