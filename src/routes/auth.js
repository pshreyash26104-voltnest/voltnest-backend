const express = require("express");

const router = express.Router();

// Authentication is intentionally not enabled until persistent storage,
// password hashing, session/token secrets, and account provisioning are configured.
router.get("/status", (_req, res) => {
  res.status(200).json({
    success: true,
    data: {
      enabled: false,
      customerRegistration: false,
      teamAccess: "invitation-only",
      message: "Secure account services are being prepared."
    }
  });
});

module.exports = router;