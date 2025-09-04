const express = require("express");
const {
  createEvent, updateEvent, deleteEvent,
  listEvents, getEvent,
  markAttendance, bulkMarkAttendance
} = require("../controllers/eventController");

const router = express.Router();

// public list & details
router.get("/", listEvents);
router.get("/:id", getEvent);

// temporarily public for testing - you can add auth back later
router.post("/", createEvent);
router.put("/:id", updateEvent);
router.delete("/:id", deleteEvent);

// attendance (temporarily public for testing)
router.post("/:id/attendance", markAttendance);
router.post("/:id/attendance/bulk", bulkMarkAttendance);

module.exports = router;
