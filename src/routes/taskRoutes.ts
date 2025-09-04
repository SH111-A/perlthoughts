import { Router } from "express";
import { Task } from "../types/task";

const router = Router();

let tasks: Task[] = [];

// ✅ Get all tasks
router.get("/", (req, res) => {
  res.json(tasks);
});

// ✅ Create new task
router.post("/", (req, res) => {
  const { title } = req.body;
  const newTask: Task = {
    id: Date.now().toString(),
    title,
    completed: false,
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// ✅ Update task
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  const task = tasks.find((t) => t.id === id);
  if (!task) return res.status(404).json({ message: "Task not found" });

  task.title = title ?? task.title;
  task.completed = completed ?? task.completed;

  res.json(task);
});

// ✅ Delete task
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter((t) => t.id !== id);
  res.status(204).send();
});

export default router;
