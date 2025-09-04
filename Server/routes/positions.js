const express = require("express");
const { POSITIONS, DEFAULT_POSITION } = require("../config/positions");
const router = express.Router();

// GET all available positions
router.get("/", (req, res) => {
  res.json({
    positions: POSITIONS,
    defaultPosition: DEFAULT_POSITION
  });
});

module.exports = router;
