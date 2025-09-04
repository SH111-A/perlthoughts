import express from "express";
import bodyParser from "body-parser";
import { db } from "./db";

const app = express();
app.use(bodyParser.json());

// Root route
app.get("/", (req, res) => {
  res.send("✅ Server is running. Use /tasks for CRUD operations.");
});

// POST /tasks
app.post("/tasks", (req, res) => {
  const { id, title, description } = req.body;
  if (!id || !title) return res.status(400).json({ error: "Task id and title required." });

  try {
    db.prepare(`INSERT INTO tasks (id, title, description) VALUES (?, ?, ?)`)
      .run(id, title, description || "");
    res.status(201).json({ message: "Task created successfully." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create task." });
  }
});

// GET /tasks
app.get("/tasks", (req, res) => {
  const tasks = db.prepare(`SELECT * FROM tasks`).all();
  res.json(tasks);
});

// DELETE /tasks/:id
app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;

  try {
    const result = db.prepare(`DELETE FROM tasks WHERE id = ?`).run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: "Task not found." });
    }

    res.json({ message: "Task deleted successfully." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete task." });
  }
});

export default app;
