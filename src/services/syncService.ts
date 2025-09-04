import { db } from "../db";

export interface SyncOperation {
  id: number;
  task_id: string;
  operation: "create" | "update" | "delete";
  data: string;
  retry_count: number;
  created_at: string;
}

// Fetch pending sync operations
export const getPendingSyncOps = (): SyncOperation[] => {
  const stmt = db.prepare("SELECT * FROM sync_queue WHERE retry_count < 3");
  return stmt.all() as SyncOperation[];
};

// Mark sync operation as completed
export const markSyncCompleted = (id: number): void => {
  db.prepare("DELETE FROM sync_queue WHERE id = ?").run(id);
};

// Increment retry count on failure
export const incrementRetry = (id: number): void => {
  db.prepare("UPDATE sync_queue SET retry_count = retry_count + 1 WHERE id = ?").run(id);
};
