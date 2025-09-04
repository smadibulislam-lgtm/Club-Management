// config/positions.js
// This file contains all available positions for club members
// You can easily add or modify positions here without changing code

const POSITIONS = [
  "president",
  "vice president", 
  "director",
  "creative director",
  "assistant director",
  "assistant director (creative)",
  "general member",
  // Add more positions here as needed:
  // "secretary",
  // "treasurer", 
  // "coordinator",
  // "executive member",
];

// Default position for new members
const DEFAULT_POSITION = "general member";

module.exports = {
  POSITIONS,
  DEFAULT_POSITION
};
