import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

// Absolute path in project root
const dbFilePath = path.resolve(process.cwd(), "database.sqlite");

if (!fs.existsSync(dbFilePath)) {
  fs.writeFileSync(dbFilePath, "");
}

export const db = new Database(dbFilePath);

// Create tables if they don't exist
db.prepare(`
  CREATE TABLE IF NOT EXISTS tasks (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    completed INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    is_deleted INTEGER DEFAULT 0,
    sync_status TEXT DEFAULT 'pending',
    server_id TEXT,
    last_synced_at TEXT
  )
`).run();

db.prepare(`
  CREATE TABLE IF NOT EXISTS sync_queue (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    task_id TEXT NOT NULL,
    operation TEXT NOT NULL,
    data TEXT NOT NULL,
    retry_count INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`).run();

console.log("✅ Database initialized and tables are ready.");
