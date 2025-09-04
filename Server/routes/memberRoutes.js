const express = require("express");
const Member = require("../models/Member");
const { 
  getMemberAttendanceForClub 
} = require("../controllers/memberController");
const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  try {
    const memberData = { ...req.body };
    
    // Handle empty strings for ObjectId fields
    if (memberData.departmentId === "" || memberData.departmentId === null) {
      delete memberData.departmentId;
    }
    if (memberData.clubId === "" || memberData.clubId === null) {
      return res.status(400).json({ message: "Club selection is required" });
    }
    
    const m = await Member.create(memberData);
    res.status(201).json(m);
  } catch (e) {
    console.error("Member creation error:", e);
    if (e.code === 11000) return res.status(409).json({ message: "Email already exists" });
    res.status(400).json({ message: e.message });
  }
});

// LIST + SEARCH: /api/members?q=&departmentId=&clubId=&page=&limit=
// in routes/memberRoutes.js (or routes/members.js), replace the LIST handler
router.get("/", async (req, res) => {
  const { q = "", departmentId, clubId, page = 1, limit = 10 } = req.query;
  const filter = {};
  if (q) {
    const re = new RegExp(q, "i");
    filter.$or = [{ name: re }, { email: re }, { studentId: re }];
  }
  if (departmentId) filter.departmentId = departmentId;
  if (clubId) filter.clubId = clubId;

  const [items, total] = await Promise.all([
    Member.find(filter)
      .populate("clubId", "name")
      .populate("departmentId", "name")
      .sort("-createdAt")
      .skip((page - 1) * limit)
      .limit(Number(limit)),
    Member.countDocuments(filter),
  ]);

  res.json({ items, total, page: Number(page), pages: Math.ceil(total / limit) });
});


// GET by id
router.get("/:id", async (req, res) => {
  const m = await Member.findById(req.params.id);
  if (!m) return res.status(404).json({ message: "Not found" });
  res.json(m);
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const m = await Member.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!m) return res.status(404).json({ message: "Not found" });
    res.json(m);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  const m = await Member.findByIdAndDelete(req.params.id);
  if (!m) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
});

router.get("/:id/attendance", getMemberAttendanceForClub);

module.exports = router;
