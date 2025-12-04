import { createSubtask, getSubtasksByTask, updateSubtaskById, deleteSubtaskById } from "../models/subtaskModel.js";

export const addSubtask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { title, status } = req.body;
    const subtaskId = await createSubtask(taskId, title, status || "To-Do");
    res.json({ msg: "Subtask created", subtaskId });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const listSubtasks = async (req, res) => {
  try {
    const { taskId } = req.params;
    const subtasks = await getSubtasksByTask(taskId);
    res.json(subtasks);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const updateSubtask = async (req, res) => {
  try {
    const { subtaskId } = req.params;
    const affected = await updateSubtaskById(subtaskId, req.body);
    if (!affected) return res.status(404).json({ msg: "Subtask not found or no changes" });
    res.json({ msg: "Subtask updated" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const removeSubtask = async (req, res) => {
  try {
    const { subtaskId } = req.params;
    const affected = await deleteSubtaskById(subtaskId);
    if (!affected) return res.status(404).json({ msg: "Subtask not found" });
    res.json({ msg: "Subtask deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

