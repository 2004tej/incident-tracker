const express = require("express");
const router = express.Router();

const {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  updateIncidentStatus,   // ✅ ADD THIS
} = require("../controllers/incidentController");

router.post("/", createIncident);
router.get("/", getIncidents);
router.get("/:id", getIncidentById);
router.put("/:id", updateIncident);
router.patch("/:id", updateIncidentStatus); // ✅ NOW WORKS

module.exports = router;
