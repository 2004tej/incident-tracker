const prisma = require("../config/db");

/* ==============================
   CREATE INCIDENT
============================== */
exports.createIncident = async (req, res) => {
  try {
    const { title, service, severity } = req.body;

    if (!title || !service || !severity) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const incident = await prisma.incident.create({
      data: {
        title,
        service,
        severity,
        status: "OPEN", // ✅ default status
      },
    });

    res.status(201).json(incident);
  } catch (error) {
    console.error("Create Incident Error:", error);
    res.status(500).json({ error: "Failed to create incident" });
  }
};

/* ==============================
   GET ALL INCIDENTS (SEARCH + FILTER + PAGINATION + SORT)
============================== */
exports.getIncidents = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      severity,
      status,
      sort = "createdAt",
      order = "desc",
    } = req.query;

    const where = {
      title: search
        ? {
            contains: search,
            mode: "insensitive", // ✅ case-insensitive search
          }
        : undefined,
      severity: severity || undefined,
      status: status || undefined,
    };

    const incidents = await prisma.incident.findMany({
      where,
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit),
      orderBy: {
        [sort]: order,
      },
    });

    const total = await prisma.incident.count({ where });

    res.json({
      total,
      page: Number(page),
      limit: Number(limit),
      incidents,
    });
  } catch (error) {
    console.error("Fetch Incidents Error:", error);
    res.status(500).json({ error: "Failed to fetch incidents" });
  }
};

/* ==============================
   GET INCIDENT BY ID
============================== */
exports.getIncidentById = async (req, res) => {
  try {
    const incident = await prisma.incident.findUnique({
      where: { id: req.params.id },
    });

    if (!incident) {
      return res.status(404).json({ error: "Incident not found" });
    }

    res.json(incident);
  } catch (error) {
    console.error("Get Incident Error:", error);
    res.status(500).json({ error: "Failed to fetch incident" });
  }
};

/* ==============================
   UPDATE FULL INCIDENT
============================== */
exports.updateIncident = async (req, res) => {
  try {
    const updated = await prisma.incident.update({
      where: { id: req.params.id },
      data: req.body,
    });

    res.json(updated);
  } catch (error) {
    console.error("Update Incident Error:", error);
    res.status(500).json({ error: "Failed to update incident" });
  }
};

/* ==============================
   UPDATE ONLY STATUS
============================== */
exports.updateIncidentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: "Status is required" });
    }

    const updated = await prisma.incident.update({
      where: { id },
      data: { status },
    });

    res.json(updated);
  } catch (error) {
    console.error("Update Status Error:", error);
    res.status(500).json({ error: "Failed to update status" });
  }
};
