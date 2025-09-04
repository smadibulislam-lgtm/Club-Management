const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Member = require("../models/Member");

const SECRET = process.env.JWT_SECRET;

// Optional auth (you said login isn't mandatory during testing).
// Keep this for protected routes (create/delete/edit).
exports.requireAuth = (req, res, next) => {
  try {
    const auth = req.headers.authorization || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
    if (!token) return res.status(401).json({ message: "Auth required" });
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};

exports.requireAdmin = (req, res, next) => {
  if (req.user?.role === "admin") return next();
  return res.status(403).json({ message: "Admin only" });
};

// Enhanced admin middleware for sensitive operations
exports.requireStrictAdmin = (req, res, next) => {
  try {
    // Check if user is authenticated
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required" });
    }
    
    // Check if user has admin role
    if (req.user.role !== "admin") {
      console.log(`Access denied - Non-admin user ${req.user.email} attempted admin action`);
      return res.status(403).json({ message: "Admin access required" });
    }
    
    // Check if admin token has the isAdmin flag (from admin login)
    if (!req.user.isAdmin) {
      console.log(`Access denied - Admin user ${req.user.email} used regular login for admin action`);
      return res.status(403).json({ message: "Please login through admin portal" });
    }
    
    console.log(`Admin action authorized for ${req.user.email}`);
    next();
  } catch (error) {
    console.error("Admin auth error:", error);
    return res.status(500).json({ message: "Authentication error" });
  }
};

// Admin OR club editor (president, vice president, creative director, assistant director in Creative dept)
exports.requireAdminOrClubEditor = async (req, res, next) => {
  try {
    if (req.user?.role === "admin") return next();

    const clubId = req.params.id || req.body?.clubId || req.query?.clubId;
    if (!mongoose.Types.ObjectId.isValid(clubId)) {
      return res.status(400).json({ message: "Invalid clubId" });
    }
    const userEmail = (req.user?.username || "").toLowerCase().trim();
    if (!userEmail) return res.status(403).json({ message: "Not allowed" });

    const me = await Member.findOne({ clubId, email: userEmail })
                           .populate("departmentId", "name");
    if (!me) return res.status(403).json({ message: "Not allowed" });

    const pos = (me.position || "").toLowerCase();
    const deptName = (me.departmentId?.name || "").toLowerCase();

    const isPresident = pos === "president";
    const isVice = pos === "vice president";
    const isCreativeDir = pos === "creative director" && deptName === "creative";
    const isAssistantCreative =
      (pos === "assistant director" || pos === "assistant director (creative)") && deptName === "creative";

    if (isPresident || isVice || isCreativeDir || isAssistantCreative) return next();

    return res.status(403).json({ message: "Not allowed" });
  } catch (e) {
    return res.status(500).json({ message: "Auth check failed" });
  }
};
