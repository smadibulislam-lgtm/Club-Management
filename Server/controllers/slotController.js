const mongoose = require("mongoose");
const Slot = require("../models/Slot");

// overlap check (same venue)
async function hasConflict({ venue, startsAt, endsAt, excludeId=null }) {
  const q = {
    venue,
    status: { $ne: "rejected" },
    $or: [
      { startsAt: { $lt: new Date(endsAt) }, endsAt: { $gt: new Date(startsAt) } }, // overlap
    ],
  };
  if (excludeId && mongoose.Types.ObjectId.isValid(excludeId)) {
    q._id = { $ne: excludeId };
  }
  const count = await Slot.countDocuments(q);
  return count > 0;
}

// POST /api/slots
exports.createSlot = async (req, res) => {
  try {
    const body = { ...req.body };
    if (!body.clubId || !body.venue || !body.startsAt || !body.endsAt)
      return res.status(400).json({ message: "clubId, venue, startsAt, endsAt required" });

    if (await hasConflict(body)) {
      return res.status(409).json({ message: "Time conflict: another booking exists in this venue" });
    }
    const slot = await Slot.create({
      ...body,
      requestedBy: (req.user?.username || "").toLowerCase().trim() || undefined,
    });
    res.status(201).json(slot);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

// GET /api/slots?clubId=&venue=&status=&from=&to=&page=&limit=
exports.listSlots = async (req, res) => {
  const { clubId, venue, status, from, to, page=1, limit=10 } = req.query;
  const filter = {};
  if (clubId) filter.clubId = clubId;
  if (venue) filter.venue = new RegExp(`^${venue}$`, "i");
  if (status) filter.status = status;
  if (from || to) {
    filter.startsAt = {};
    if (from) filter.startsAt.$gte = new Date(from);
    if (to) filter.startsAt.$lte = new Date(to);
  }
  const [items, total] = await Promise.all([
    Slot.find(filter).sort({ startsAt: 1 }).skip((page-1)*limit).limit(Number(limit))
      .populate("clubId","name shortCode").populate("eventId","title"),
    Slot.countDocuments(filter),
  ]);
  res.json({ items, total, page:Number(page), pages: Math.ceil(total/limit) });
};

// GET /api/slots/:id
exports.getSlot = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id)
      .populate("clubId", "name shortCode")
      .populate("eventId", "title");
    if (!slot) return res.status(404).json({ message: "Slot not found" });
    res.json(slot);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

// PUT /api/slots/:id (update details OR approve/reject)
exports.updateSlot = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };
    if (updates.startsAt || updates.endsAt || updates.venue) {
      const current = await Slot.findById(id);
      if (!current) return res.status(404).json({ message: "Not found" });
      const check = {
        venue: updates.venue || current.venue,
        startsAt: updates.startsAt || current.startsAt,
        endsAt: updates.endsAt || current.endsAt,
      };
      if (await hasConflict({ ...check, excludeId: id })) {
        return res.status(409).json({ message: "Time conflict: another booking exists in this venue" });
      }
    }
    if (updates.status && ["approved","rejected"].includes(updates.status)) {
      updates.approvedBy = (req.user?.username || "").toLowerCase().trim();
    }
    const slot = await Slot.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!slot) return res.status(404).json({ message: "Not found" });
    res.json(slot);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

// DELETE /api/slots/:id
exports.deleteSlot = async (req, res) => {
  const ok = await Slot.findByIdAndDelete(req.params.id);
  if (!ok) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
};
