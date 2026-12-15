"use strict";

const PRIORITIES = ["low", "medium", "high"];
const STATUSES = ["todo", "in-progress", "done"];

/** Validate a task payload. `partial` allows missing fields (for PATCH). */
function validateTask({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body || {};
    const errors = [];
    const clean = {};

    if (body.title !== undefined || !partial) {
      if (typeof body.title !== "string" || !body.title.trim()) {
        errors.push("title is required and must be a non-empty string");
      } else if (body.title.trim().length > 200) {
        errors.push("title must be at most 200 characters");
      } else {
        clean.title = body.title.trim();
      }
    }
    if (body.description !== undefined) {
      if (typeof body.description !== "string") errors.push("description must be a string");
      else clean.description = body.description.trim();
    }
    if (body.priority !== undefined) {
      if (!PRIORITIES.includes(body.priority)) errors.push(`priority must be one of: ${PRIORITIES.join(", ")}`);
      else clean.priority = body.priority;
    }
    if (body.status !== undefined) {
      if (!STATUSES.includes(body.status)) errors.push(`status must be one of: ${STATUSES.join(", ")}`);
      else clean.status = body.status;
    }
    if (body.dueDate !== undefined && body.dueDate !== null) {
      if (Number.isNaN(Date.parse(body.dueDate))) errors.push("dueDate must be a valid date (YYYY-MM-DD)");
      else clean.dueDate = body.dueDate;
    }

    if (errors.length) return res.status(400).json({ success: false, errors });
    req.cleanBody = clean;
    next();
  };
}

module.exports = { validateTask, PRIORITIES, STATUSES };
