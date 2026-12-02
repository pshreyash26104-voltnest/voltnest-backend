const express = require("express");
const router = express.Router();

router.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    service: "VoltNest API",
    status: "healthy",
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
