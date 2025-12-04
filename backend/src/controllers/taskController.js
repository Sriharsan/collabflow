import { createTask, getTasksByProject, updateTaskById, deleteTaskById, setTaskCompletion, setAssignee } from "../models/taskModel.js";

export const addTask = async (req, res) => {
  try {
    const {
      title,
      description,
      due_date: dueDate,
      project_id: projectId,
      assignee_id: assigneeId,
      status,
      priority,
    } = req.body;
    const taskId = await createTask(title, description, dueDate, projectId, assigneeId);
    if (status || priority) {
      try {
        await updateTaskById(taskId, { status, priority });
      } catch (e) {
        // Ignore if optional columns are not present; task is still created
      }
    }
    res.json({ msg: "Task created", taskId });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const listTasks = async (req, res) => {
  try {
    const { projectId } = req.params;
    const tasks = await getTasksByProject(projectId);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const updates = req.body;
    const affected = await updateTaskById(taskId, updates);
    if (!affected) return res.status(404).json({ msg: "Task not found or no changes" });
    res.json({ msg: "Task updated" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const removeTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const affected = await deleteTaskById(taskId);
    if (!affected) return res.status(404).json({ msg: "Task not found" });
    res.json({ msg: "Task deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const toggleCompletion = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { isCompleted } = req.body;
    await setTaskCompletion(taskId, !!isCompleted);
    res.json({ msg: "Task completion toggled" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const assign = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { userId } = req.body;
    await setAssignee(taskId, userId);
    res.json({ msg: "Task assigned" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const unassign = async (req, res) => {
  try {
    const { taskId } = req.params;
    await setAssignee(taskId, null);
    res.json({ msg: "Task unassigned" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
