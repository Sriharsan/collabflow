import { addCollaborator, removeCollaborator, listCollaborators, updateRole } from "../models/collabModel.js";
import { findUserByEmail } from "../models/userModel.js";

export const add = async (req, res) => {
  try {
    const { projectId } = req.params;
    let { userId, email, role } = req.body;
    if (!userId && email) {
      const user = await findUserByEmail(email);
      if (!user) return res.status(404).json({ msg: "User not found" });
      userId = user.id;
    }
    if (!userId) return res.status(400).json({ msg: "userId or email is required" });
    await addCollaborator(projectId, userId, role || "Editor");
    res.json({ msg: "Collaborator added" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const remove = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { userId } = req.body;
    await removeCollaborator(projectId, userId);
    res.json({ msg: "Collaborator removed" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const list = async (req, res) => {
  try {
    const { projectId } = req.params;
    const rows = await listCollaborators(projectId);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const setRole = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { userId, role } = req.body;
    await updateRole(projectId, userId, role);
    res.json({ msg: "Role updated" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


