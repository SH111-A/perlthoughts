// src/routes/tasks.ts
import { Router } from "express";
import { Task } from "../types/task";

const router = Router();
let tasks: Task[] = [];

// GET all tasks
router.get("/", (req, res) => {
  res.json(tasks);
});

// GET a task by ID
router.get("/:id", (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
});

// POST new task
router.post("/", (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTask: Task = {
    id: Date.now().toString(),
    title,
    description, // optional
    completed: false,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT update task
router.put("/:id", (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });

  const { title, description, completed } = req.body;

  task.title = title ?? task.title;
  task.description = description ?? task.description;
  task.completed = completed ?? task.completed;

  res.json(task);
});

// DELETE task
router.delete("/:id", (req, res) => {
  tasks = tasks.filter(t => t.id !== req.params.id);
  res.status(204).send();
});

export default router;
