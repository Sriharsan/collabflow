import { createProject, getProjectsByUser, getProjectTaskStats } from "../models/projectModel.js";

export const addProject = async (req, res) => {
  try {
    const { name, description, deadline } = req.body;
    const projectId = await createProject(name, description, req.user.id, deadline || null);
    res.json({ msg: "Project created", projectId });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const listProjects = async (req, res) => {
  try {
    const projects = await getProjectsByUser(req.user.id);
    res.json(projects);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const getProjectStats = async (req, res) => {
  try {
    const { projectId } = req.params;
    const stats = await getProjectTaskStats(projectId);
    res.json(stats);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
