const mongoose = require("mongoose");
const Member = require("../models/Member");
const Event = require("../models/Event");
const Attendance = require("../models/Attendance");

// Add Member
exports.addMember = async (req, res) => {
  try {
    const memberData = { ...req.body };

    // normalize email
    if (memberData.email) memberData.email = memberData.email.toLowerCase().trim();

    // optional department
    if (memberData.departmentId === "") delete memberData.departmentId;

    // required clubId + validate ids
    if (!memberData.clubId) {
      return res.status(400).json({ message: "Club selection is required" });
    }
    if (!mongoose.Types.ObjectId.isValid(memberData.clubId)) {
      return res.status(400).json({ message: "Invalid clubId" });
    }
    if (memberData.departmentId && !mongoose.Types.ObjectId.isValid(memberData.departmentId)) {
      return res.status(400).json({ message: "Invalid departmentId" });
    }

    const newMember = await Member.create(memberData);
    res.status(201).json(newMember);
  } catch (err) {
    console.error("Add member error:", err);
    if (err?.code === 11000) {
      return res.status(409).json({ message: "Email already exists" });
    }
    res.status(400).json({ message: err.message });
  }
};

// Get Members (filters + pagination)
exports.getMembers = async (req, res) => {
  try {
    const { q = "", clubId, departmentId, page = 1, limit = 10 } = req.query;
    const filter = {};

    if (q) {
      const re = new RegExp(q, "i");
      filter.$or = [{ name: re }, { email: re }, { studentId: re }];
    }
    if (clubId) filter.clubId = clubId;
    if (departmentId) filter.departmentId = departmentId;

    const [items, total] = await Promise.all([
      Member.find(filter)
        .populate("clubId", "name")
        .populate("departmentId", "name")
        .sort("name")
        .skip((Number(page) - 1) * Number(limit))
        .limit(Number(limit)),
      Member.countDocuments(filter),
    ]);

    res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    console.error("Get members error:", err);
    res.status(500).json({ message: err.message });
  }
};

// GET /api/members/:id/attendance?clubId=...
exports.getMemberAttendanceForClub = async (req, res) => {
  const { id } = req.params;
  const { clubId } = req.query;
  if (!clubId) return res.status(400).json({ message: "clubId required" });

  const events = await Event.find({ clubId }).select("_id title startsAt").lean();
  const ids = events.map(e => e._id);
  if (!ids.length) return res.json({ totalEvents: 0, attended: 0, rate: 0, rows: [] });

  const rows = await Attendance.find({ memberId: id, eventId: { $in: ids } })
    .populate("eventId","title startsAt")
    .lean();

  const attended = rows.filter(r => r.present).length;
  const totalEvents = ids.length;
  const rate = totalEvents ? Math.round(attended * 100 / totalEvents) : 0;

  res.json({
    totalEvents, attended, rate,
    rows: rows.map(r => ({
      present: r.present,
      eventTitle: r.eventId?.title,
      when: r.eventId?.startsAt
    }))
  });
};
