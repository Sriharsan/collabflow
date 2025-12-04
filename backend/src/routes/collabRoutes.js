import express from "express";
import { add, remove, list, setRole } from "../controllers/collabController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:projectId", authMiddleware, list);
router.post("/:projectId", authMiddleware, add);
router.patch("/:projectId/role", authMiddleware, setRole);
router.delete("/:projectId", authMiddleware, remove);

export default router;

