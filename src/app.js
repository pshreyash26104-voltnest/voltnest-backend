const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const healthRouter = require("./routes/health");
const devicesRouter = require("./routes/devices");
const authRouter = require("./routes/auth");

const app = express();
// Render places the service behind one trusted proxy hop.
app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(helmet());

const allowedOrigins = (process.env.CORS_ORIGINS || "")
  .split(",").map((value) => value.trim()).filter(Boolean);

if (allowedOrigins.length) {
  app.use(cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("Origin not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  }));
}

app.use(express.json({ limit: "10kb" }));
app.use("/api/", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false
}));

app.get("/", (_req, res) => {
  res.json({ success: true, name: "VoltNest API", version: "1.0.0" });
});

app.use("/api/v1/health", healthRouter);
app.use("/api/v1/devices", devicesRouter);
app.use("/api/v1/auth", authRouter);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { code: "NOT_FOUND", message: "Resource not found" }
  });
});

app.use((err, _req, res, _next) => {
  if (process.env.NODE_ENV !== "production") console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    error: {
      code: status >= 500 ? "INTERNAL_SERVER_ERROR" : "REQUEST_ERROR",
      message: status >= 500 ? "An unexpected server error occurred." : err.message
    }
  });
});

module.exports = app;
