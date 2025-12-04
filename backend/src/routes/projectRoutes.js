import express from "express";
import { addProject, listProjects, getProjectStats } from "../controllers/projectController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// List projects for current user
router.get("/", authMiddleware, listProjects);

// Create new project (supports optional deadline)
router.post("/", authMiddleware, addProject);

// Basic dashboard stats for a project
router.get("/:projectId/stats", authMiddleware, getProjectStats);

export default router;
