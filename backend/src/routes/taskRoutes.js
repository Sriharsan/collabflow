import express from "express";
import { addTask, listTasks, updateTask, removeTask, toggleCompletion, assign, unassign } from "../controllers/taskController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();
router.post("/", authMiddleware, addTask);
router.get("/:projectId", authMiddleware, listTasks);
router.put("/:taskId", authMiddleware, updateTask);
router.delete("/:taskId", authMiddleware, removeTask);
router.patch("/:taskId/toggle", authMiddleware, toggleCompletion);
router.patch("/:taskId/assign", authMiddleware, assign);
router.patch("/:taskId/unassign", authMiddleware, unassign);

export default router;
