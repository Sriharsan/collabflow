import express from "express";
import { addSubtask, listSubtasks, updateSubtask, removeSubtask } from "../controllers/subtaskController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:taskId", authMiddleware, listSubtasks);
router.post("/:taskId", authMiddleware, addSubtask);
router.put("/:subtaskId", authMiddleware, updateSubtask);
router.delete("/:subtaskId", authMiddleware, removeSubtask);

export default router;

