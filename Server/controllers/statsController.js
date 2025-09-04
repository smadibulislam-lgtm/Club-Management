const Member = require("../models/Member");
const Event = require("../models/Event");
const Club = require("../models/club");

exports.getStats = async (req, res) => {
  try {
    const [members, events, clubs, upcoming, ongoing, past] = await Promise.all([
      Member.countDocuments({}),
      Event.countDocuments({}),
      Club.countDocuments({}),
      Event.countDocuments({ status: "upcoming" }),
      Event.countDocuments({ status: "ongoing" }),
      Event.countDocuments({ status: "past" }),
    ]);
    res.json({ members, events, clubs, upcoming, ongoing, past });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// per club quick stats
exports.getClubStats = async (req, res) => {
  try {
    const { clubId } = req.params;
    const [members, events, upcoming, ongoing, past] = await Promise.all([
      Member.countDocuments({ clubId }),
      Event.countDocuments({ clubId }),
      Event.countDocuments({ clubId, status: "upcoming" }),
      Event.countDocuments({ clubId, status: "ongoing" }),
      Event.countDocuments({ clubId, status: "past" }),
    ]);
    res.json({ members, events, upcoming, ongoing, past });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
