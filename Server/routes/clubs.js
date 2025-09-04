const express = require("express");
const {
  createClub, getClubs, getClub, updateClub, deleteClub
} = require("../controllers/clubController");
const { requireAuth, requireAdmin, requireAdminOrClubEditor } = require("../middleware/auth");
const { upload } = require("../middleware/upload");
const Club = require("../models/club");

const router = express.Router();

// public
router.get("/", getClubs);
router.get("/:id", getClub);

// temporarily public for testing
router.post("/", createClub);
router.delete("/:id", deleteClub);

// edit: temporarily public for testing
router.put("/:id", updateClub);

// logo upload (temporarily public for testing)
router.post("/:id/logo", upload.single("logo"), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  const club = await Club.findByIdAndUpdate(
    req.params.id,
    { logoUrl: `/uploads/${req.file.filename}` },
    { new: true }
  );
  if (!club) return res.status(404).json({ message: "Not found" });
  res.json(club);
});

module.exports = router;
