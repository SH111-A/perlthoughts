import { Router } from "express";
import { getPendingSyncOps, markSyncCompleted, incrementRetry } from "../services/syncService";

const router = Router();

// Trigger sync (mock)
router.post("/trigger", (req, res) => {
  const ops = getPendingSyncOps();
  // Here you would call your remote API to sync each operation
  ops.forEach(op => {
    try {
      console.log("Syncing:", op);
      markSyncCompleted(op.id);
    } catch {
      incrementRetry(op.id);
    }
  });
  res.json({ message: "Sync processed", count: ops.length });
});

// Check pending
router.get("/status", (req, res) => {
  const ops = getPendingSyncOps();
  res.json({ pending: ops.length });
});

export default router;
