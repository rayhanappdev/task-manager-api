"use strict";

const express = require("express");
const tasksRouter = require("./routes/tasks");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "Task Manager API",
    version: "1.0.0",
    author: "Md Rabbi Rayhan",
    endpoints: {
      "GET /api/tasks": "List tasks (filters: status, priority, search)",
      "GET /api/tasks/stats": "Task counts by status",
      "GET /api/tasks/:id": "Get one task",
      "POST /api/tasks": "Create a task",
      "PATCH /api/tasks/:id": "Update a task",
      "DELETE /api/tasks/:id": "Delete a task",
    },
  });
});

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/tasks", tasksRouter);

app.use((req, res) => res.status(404).json({ success: false, error: "Route not found" }));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, error: "Invalid JSON body" });
  }
  console.error(err);
  res.status(500).json({ success: false, error: "Internal server error" });
});

module.exports = app;
