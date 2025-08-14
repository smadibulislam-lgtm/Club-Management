require("dotenv").config(); 
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const memberRoutes = require("./routes/memberRoutes"); // for member operations
const authRoutes = require("./routes/auth");           // for login/logout/signup

const app = express();
app.use(cors());
app.use(express.json());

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
app.use("/api/auth", authRoutes);      // Auth routes (login, logout, create account)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
