const mongoose = require("mongoose");
const Event = require("../models/Event");
const Attendance = require("../models/Attendance");

// Helper function to compute status from dates
function computeStatus(startsAt, endsAt) {
  const now = new Date();
  if (startsAt <= now && endsAt >= now) return "ongoing";
  if (endsAt < now) return "past";
  return "upcoming";
}

exports.createEvent = async (req, res) => {
  try {
    const body = { ...req.body };
    if (!mongoose.Types.ObjectId.isValid(body.clubId)) {
      return res.status(400).json({ message: "Invalid clubId" });
    }
    
    // Ensure proper dates and status
    body.startsAt = new Date(body.startsAt);
    body.endsAt = new Date(body.endsAt);
    
    if (!(body.startsAt instanceof Date) || isNaN(body.startsAt) ||
        !(body.endsAt instanceof Date) || isNaN(body.endsAt)) {
      return res.status(400).json({ message: "Invalid dates" });
    }
    
    if (body.endsAt <= body.startsAt) {
      return res.status(400).json({ message: "End time must be after start time" });
    }
    
    // Compute status based on dates
    body.status = computeStatus(body.startsAt, body.endsAt);
    
    const ev = await Event.create(body);
    res.status(201).json(ev);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const updates = { ...req.body };
    const ev = await Event.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!ev) return res.status(404).json({ message: "Not found" });
    // recompute status
    await ev.save();
    res.json(ev);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    await Attendance.deleteMany({ eventId: req.params.id });
    const ok = await Event.findByIdAndDelete(req.params.id);
    if (!ok) return res.status(404).json({ message: "Not found" });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

// GET /api/events?clubId=&status=&q=&from=&to=&page=&limit=
exports.listEvents = async (req, res) => {
  const { clubId, status, q = "", from, to, page = 1, limit = 10 } = req.query;
  const filter = {};
  if (clubId) filter.clubId = clubId;
  if (status) filter.status = status;
  if (q) {
    const re = new RegExp(q, "i");
    filter.$or = [{ title: re }, { location: re }, { sponsors: re }];
  }
  if (from || to) {
    filter.startsAt = {};
    if (from) filter.startsAt.$gte = new Date(from);
    if (to) filter.startsAt.$lte = new Date(to);
  }

  const [items, total] = await Promise.all([
    Event.find(filter).sort({ startsAt: 1 })
      .skip((page-1)*limit).limit(Number(limit)),
    Event.countDocuments(filter),
  ]);

  res.json({ items, total, page: Number(page), pages: Math.ceil(total/limit) });
};

exports.getEvent = async (req, res) => {
  const ev = await Event.findById(req.params.id);
  if (!ev) return res.status(404).json({ message: "Not found" });
  const attendance = await Attendance.find({ eventId: ev._id }).populate("memberId", "name email studentId");
  res.json({ event: ev, attendance });
};

// Attendance
exports.markAttendance = async (req, res) => {
  try {
    const { eventId, memberId, present = true } = req.body;
    if (!mongoose.Types.ObjectId.isValid(eventId) || !mongoose.Types.ObjectId.isValid(memberId)) {
      return res.status(400).json({ message: "Invalid ids" });
    }
    const att = await Attendance.findOneAndUpdate(
      { eventId, memberId },
      { present, markedBy: req.user?._id },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    res.json(att);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

exports.bulkMarkAttendance = async (req, res) => {
  try {
    const { eventId, memberIds = [] } = req.body;
    if (!mongoose.Types.ObjectId.isValid(eventId)) return res.status(400).json({ message: "Invalid eventId" });
    const docs = memberIds.map(mId => ({ updateOne: {
      filter: { eventId, memberId: mId },
      update: { $set: { present: true } },
      upsert: true
    }}));
    if (docs.length) await Attendance.bulkWrite(docs);
    res.json({ ok: true, count: docs.length });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};
