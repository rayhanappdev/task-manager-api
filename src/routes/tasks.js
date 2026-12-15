"use strict";

const express = require("express");
const store = require("../store");
const { validateTask } = require("../middleware/validate");

const router = express.Router();

// GET /api/tasks?status=todo&priority=high&search=exam
router.get("/", (req, res) => {
  const { status, priority, search } = req.query;
  const tasks = store.list({ status, priority, search });
  res.json({ success: true, count: tasks.length, data: tasks });
});

// GET /api/tasks/stats
router.get("/stats", (req, res) => {
  res.json({ success: true, data: store.stats() });
});

// GET /api/tasks/:id
router.get("/:id", (req, res) => {
  const task = store.get(req.params.id);
  if (!task) return res.status(404).json({ success: false, error: "Task not found" });
  res.json({ success: true, data: task });
});

// POST /api/tasks
router.post("/", validateTask(), (req, res) => {
  const task = store.create(req.cleanBody);
  res.status(201).json({ success: true, data: task });
});

// PATCH /api/tasks/:id
router.patch("/:id", validateTask({ partial: true }), (req, res) => {
  const task = store.update(req.params.id, req.cleanBody);
  if (!task) return res.status(404).json({ success: false, error: "Task not found" });
  res.json({ success: true, data: task });
});

// DELETE /api/tasks/:id
router.delete("/:id", (req, res) => {
  if (!store.remove(req.params.id)) {
    return res.status(404).json({ success: false, error: "Task not found" });
  }
  res.json({ success: true, message: "Task deleted" });
});

module.exports = router;
