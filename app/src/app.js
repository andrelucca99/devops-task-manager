
const express = require("express");
const pool = require("./database/pool");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "DevOps Task Manager API",
  });
});

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    return res.status(200).json({
      status: "healthy",
      database: "connected",
    });
  } catch (error) {
    console.error("Health check failed:", error.message);

    return res.status(503).json({
      status: "unhealthy",
      database: "disconnected",
    });
  }
});

app.use("/tasks", taskRoutes);

module.exports = app;
