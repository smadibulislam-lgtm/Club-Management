const express = require("express");
const { createSlot, listSlots, updateSlot, deleteSlot, getSlot } = require("../controllers/slotController");

const router = express.Router();

// Test route
router.get("/test", (req, res) => {
  res.json({ message: "Slots route is working!" });
});

// temporarily public for testing
router.get("/", listSlots);
router.get("/:id", getSlot);
router.post("/", createSlot);
router.put("/:id", updateSlot);
router.delete("/:id", deleteSlot);

module.exports = router;
