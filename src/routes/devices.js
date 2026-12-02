const express = require("express");
const { randomUUID } = require("node:crypto");

const router = express.Router();

// Temporary in-memory store for API development.
// Devices will be persisted in PostgreSQL in a later milestone.
const devices = new Map();
const allowedTypes = new Set(["light", "fan", "switch", "sensor", "other"]);

router.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    count: devices.size,
    data: Array.from(devices.values())
  });
});

router.post("/", (req, res) => {
  const { name, type, room } = req.body || {};

  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Device name is required." }
    });
  }

  const normalizedName = name.trim();
  if (normalizedName.length > 80) {
    return res.status(400).json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Device name must be at most 80 characters." }
    });
  }

  const normalizedType = typeof type === "string" ? type.trim().toLowerCase() : "";
  if (!allowedTypes.has(normalizedType)) {
    return res.status(400).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Device type must be light, fan, switch, sensor, or other."
      }
    });
  }

  const normalizedRoom = typeof room === "string" ? room.trim() : "";
  if (room !== undefined && typeof room !== "string") {
    return res.status(400).json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Room must be a string of at most 80 characters." }
    });
  }

  if (normalizedRoom.length > 80) {
    return res.status(400).json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Room must be a string of at most 80 characters." }
    });
  }

  const device = {
    id: randomUUID(),
    name: normalizedName,
    type: normalizedType,
    room: normalizedRoom,
    status: "offline",
    createdAt: new Date().toISOString()
  };

  devices.set(device.id, device);
  return res.status(201).json({ success: true, data: device });
});

router.get("/:id", (req, res) => {
  const device = devices.get(req.params.id);

  if (!device) {
    return res.status(404).json({
      success: false,
      error: { code: "DEVICE_NOT_FOUND", message: "Device not found." }
    });
  }

  return res.status(200).json({ success: true, data: device });
});

module.exports = router;
