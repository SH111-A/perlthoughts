// src/services/taskService.ts
import { db } from "../db";
import { Task } from "../types/task";
import { v4 as uuidv4 } from "uuid";

// Get all non-deleted tasks
export const getAllTasks = (): Task[] => {
  const stmt = db.prepare("SELECT * FROM tasks WHERE is_deleted = 0");
  const rows = stmt.all(); // synchronous
  return rows as Task[];
};

// Get task by ID
export const getTaskById = (id: string): Task | undefined => {
  const stmt = db.prepare("SELECT * FROM tasks WHERE id = ?");
  const row = stmt.get(id); // synchronous
  return row ? (row as Task) : undefined;
};

// Create new task
export const createTask = (title: string, description?: string): Task => {
  const id = uuidv4();
  const now = new Date().toISOString();
  const stmt = db.prepare(`
    INSERT INTO tasks (id, title, description, completed, created_at, updated_at, is_deleted, sync_status)
    VALUES (?, ?, ?, 0, ?, ?, 0, 'pending')
  `);
  stmt.run(id, title, description ?? null, now, now);
  return { id, title, description, completed: false };
};

// Update task
export const updateTask = (id: string, updates: Partial<Task>): Task | undefined => {
  const task = getTaskById(id);
  if (!task) return undefined;

  const updatedTask = { ...task, ...updates, updated_at: new Date().toISOString() };
  const stmt = db.prepare(`
    UPDATE tasks SET title = ?, description = ?, completed = ?, updated_at = ? WHERE id = ?
  `);
  stmt.run(updatedTask.title, updatedTask.description ?? null, updatedTask.completed ? 1 : 0, updatedTask.updated_at, id);

  return updatedTask;
};

// Soft-delete task
export const deleteTask = (id: string): boolean => {
  const task = getTaskById(id);
  if (!task) return false;

  const stmt = db.prepare(`
    UPDATE tasks SET is_deleted = 1, updated_at = ? WHERE id = ?
  `);
  stmt.run(new Date().toISOString(), id);
  return true;
};
