# ✅ Task Manager API

A clean REST API for managing tasks, built with Node.js and Express. Full CRUD, filtering, search, validation and stats — with a layered structure (routes → validation middleware → store) so the in-memory store can later be swapped for MongoDB without touching the routes.

## ✨ Features

- Create, read, update and delete tasks
- Filter by `status` / `priority`, full-text `search` on title & description
- Task fields: title, description, priority (`low|medium|high`), status (`todo|in-progress|done`), due date
- Request validation with clear error messages
- `/api/tasks/stats` endpoint with counts by status
- Consistent JSON responses (`{ success, data }`), proper HTTP status codes
- Seeded with two demo tasks so it works immediately

## 🛠️ Tech Stack

- Node.js (≥ 18), Express 4
- In-memory store (demo mode — no database setup needed)

## 🚀 How to Run

```bash
npm install
npm start
# Task Manager API running at http://localhost:3000
```

Copy `.env.example` to `.env` to change the port.

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | List tasks (`?status=todo&priority=high&search=exam`) |
| GET | `/api/tasks/stats` | Counts by status |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update a task (partial) |
| DELETE | `/api/tasks/:id` | Delete a task |

### Examples

```bash
# Create a task
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Prepare viva slides","priority":"high","dueDate":"2026-12-20"}'

# List high-priority tasks
curl "http://localhost:3000/api/tasks?priority=high"

# Mark a task done
curl -X PATCH http://localhost:3000/api/tasks/<id> \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'

# Delete a task
curl -X DELETE http://localhost:3000/api/tasks/<id>
```

## 📁 Folder Structure

```
task-manager-api/
├── src/
│   ├── server.js            # entry point
│   ├── app.js               # express app + error handling
│   ├── store.js             # in-memory data store (swap for MongoDB later)
│   ├── routes/
│   │   └── tasks.js         # /api/tasks routes
│   └── middleware/
│       └── validate.js      # payload validation
├── .env.example
├── package.json
├── LICENSE
└── README.md
```

## 👨‍💻 Author

**Md Rabbi Rayhan** — Flutter App Developer & CSE student, Bangladesh

## 📄 License

MIT
