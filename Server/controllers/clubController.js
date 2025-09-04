const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Club = require("../models/club");
const Department = require("../models/departments");
const Member = require("../models/Member");

const DEFAULT_DEPTS = ["Logistics","Research and Development","Creative","Accounts","HR"];

// Randomized unique 3–5 digit id (>=100), avoids naive 100,101...
async function generateClubNumericId() {
  const used = new Set((await Club.find().select("clubNumericId -_id").lean()).map(x => x.clubNumericId));
  // Try 20 times in 3-digit space, then 20 in 4-digit, then 5-digit
  const pick = (min, max, tries) => {
    for (let i = 0; i < tries; i++) {
      const n = Math.floor(Math.random() * (max - min + 1)) + min;
      if (!used.has(n)) return n;
    }
    return null;
  };
  return pick(100, 999, 20) || pick(1000, 9999, 20) || pick(10000, 99999, 50);
}

exports.createClub = async (req, res) => {
  let session = null;
  try {
    const body = { ...req.body };

    if (!body.shortCode || !/^[A-Z]{2,10}$/.test(body.shortCode)) {
      return res.status(400).json({ message: "shortCode must be 2–10 uppercase letters (A–Z)" });
    }
    body.shortCode = body.shortCode.toUpperCase();

    // optional email normalization
    if (body.email) body.email = body.email.toLowerCase().trim();

    // auto id
    body.clubNumericId = await generateClubNumericId();
    if (!body.clubNumericId) return res.status(400).json({ message: "Could not generate clubNumericId" });

    try { session = await mongoose.startSession(); session.startTransaction(); } catch { session = null; }

    const club = (await Club.create([body], session ? { session } : undefined))[0];

    // seed default departments
    const docs = DEFAULT_DEPTS.map(name => ({ clubId: club._id, name }));
    await Department.insertMany(docs, { ordered: false, ...(session ? { session } : {}) }).catch(() => {});

    if (session) { await session.commitTransaction(); session.endSession(); }

    const departments = await Department.find({ clubId: club._id }).sort("name");
    return res.status(201).json({ club, departments });

  } catch (e) {
    if (session) try { await session.abortTransaction(); session.endSession(); } catch {}
    return res.status(400).json({ message: e.message });
  }
};

exports.getClubs = async (req, res) => {
  const { q = "", page = 1, limit = 10 } = req.query;
  const filter = {};
  if (q) {
    const re = new RegExp(q, "i");
    filter.$or = [{ name: re }, { shortCode: re }];
  }
  const [items, total] = await Promise.all([
    Club.find(filter).sort("name").skip((page-1)*limit).limit(Number(limit)),
    Club.countDocuments(filter),
  ]);
  res.json({ items, total, page: Number(page), pages: Math.ceil(total/limit) });
};

exports.getClub = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: "Invalid id" });
  const club = await Club.findById(id);
  if (!club) return res.status(404).json({ message: "Not found" });
  const departments = await Department.find({ clubId: id }).sort("name");

  // Optional permission hint (if token present): canEdit
  let canEdit = false;
  try {
    const auth = req.headers.authorization || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
    if (token) {
      const user = jwt.verify(token, process.env.JWT_SECRET);
      if (user?.role === "admin") canEdit = true;
      else {
        const me = await Member.findOne({ clubId: id, email: (user?.username||"").toLowerCase().trim() })
                               .populate("departmentId", "name");
        if (me) {
          const pos = (me.position || "").toLowerCase();
          const deptName = (me.departmentId?.name || "").toLowerCase();
          if (pos === "president" || pos === "vice president" ||
             (pos === "creative director" && deptName === "creative") ||
             ((pos === "assistant director" || pos === "assistant director (creative)") && deptName === "creative")) {
            canEdit = true;
          }
        }
      }
    }
  } catch {}
  res.json({ club, departments, canEdit });
};

exports.updateClub = async (req, res) => {
  const { id } = req.params;
  const updates = { ...req.body };
  delete updates.shortCode;
  delete updates.clubNumericId;
  if (updates.email) updates.email = updates.email.toLowerCase().trim();

  const club = await Club.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
  if (!club) return res.status(404).json({ message: "Not found" });
  res.json(club);
};

exports.deleteClub = async (req, res) => {
  const { id } = req.params;
  const { confirm } = req.query;
  if (!confirm) {
    return res.status(409).json({
      message: "Deleting will remove all departments & members of this club. Re-try with ?confirm=true to proceed."
    });
  }
  let session = null;
  try {
    try { session = await mongoose.startSession(); session.startTransaction(); } catch { session = null; }
    await Department.deleteMany({ clubId: id }, session ? { session } : {});
    await Member.deleteMany({ clubId: id }, session ? { session } : {});
    await Club.findByIdAndDelete(id, session ? { session } : {});
    if (session) { await session.commitTransaction(); session.endSession(); }
    res.json({ ok: true });
  } catch (e) {
    if (session) try { await session.abortTransaction(); session.endSession(); } catch {}
    res.status(500).json({ message: e.message });
  }
};
