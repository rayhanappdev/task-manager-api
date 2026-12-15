"use strict";

/**
 * In-memory task store.
 * Swap this module for a MongoDB/Mongoose implementation without touching
 * the routes — every function returns plain task objects.
 */

const crypto = require("crypto");

const tasks = new Map();

function seed() {
  const now = new Date().toISOString();
  [
    { title: "Welcome to Task Manager API", description: "Try GET /api/tasks", priority: "medium", status: "todo" },
    { title: "Create your first task", description: "POST /api/tasks with a JSON body", priority: "high", status: "in-progress" },
  ].forEach((t) => create(t, now));
}

function create(data, at) {
  const now = at || new Date().toISOString();
  const task = {
    id: crypto.randomUUID(),
    title: data.title,
    description: data.description || "",
    priority: data.priority || "medium",
    status: data.status || "todo",
    dueDate: data.dueDate || null,
    createdAt: now,
    updatedAt: now,
  };
  tasks.set(task.id, task);
  return task;
}

function list({ status, priority, search } = {}) {
  let items = [...tasks.values()];
  if (status) items = items.filter((t) => t.status === status);
  if (priority) items = items.filter((t) => t.priority === priority);
  if (search) {
    const q = search.toLowerCase();
    items = items.filter((t) =>
      t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
  }
  return items.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

function get(id) { return tasks.get(id) || null; }

function update(id, patch) {
  const task = tasks.get(id);
  if (!task) return null;
  Object.assign(task, patch, { updatedAt: new Date().toISOString() });
  return task;
}

function remove(id) { return tasks.delete(id); }

function stats() {
  const items = [...tasks.values()];
  return {
    total: items.length,
    todo: items.filter((t) => t.status === "todo").length,
    inProgress: items.filter((t) => t.status === "in-progress").length,
    done: items.filter((t) => t.status === "done").length,
  };
}

seed();
module.exports = { create, list, get, update, remove, stats };
