import pool from "../config/db.js";

export const createTask = async (title, description, dueDate, projectId, assigneeId) => {
  const [result] = await pool.query(
    "INSERT INTO tasks (title,description,due_date,project_id,assignee_id) VALUES (?,?,?,?,?)",
    [title, description, dueDate, projectId, assigneeId]
  );
  return result.insertId;
};

export const getTasksByProject = async (projectId) => {
  const [rows] = await pool.query(
    "SELECT * FROM tasks WHERE project_id=?",
    [projectId]
  );
  return rows;
};

export const getTaskById = async (taskId) => {
  const [rows] = await pool.query("SELECT * FROM tasks WHERE id=?", [taskId]);
  return rows[0];
};

export const updateTaskById = async (taskId, updates) => {
  const fields = [];
  const values = [];
  const allowed = {
    title: "title",
    description: "description",
    due_date: "due_date",
    status: "status",
    priority: "priority",
    assignee_id: "assignee_id",
    project_id: "project_id",
  };
  Object.entries(updates).forEach(([key, val]) => {
    if (allowed[key] !== undefined) {
      fields.push(`${allowed[key]} = ?`);
      values.push(val);
    }
  });
  if (!fields.length) return 0;
  values.push(taskId);
  const [result] = await pool.query(
    `UPDATE tasks SET ${fields.join(", ")} WHERE id = ?`,
    values
  );
  return result.affectedRows;
};

export const deleteTaskById = async (taskId) => {
  const [result] = await pool.query("DELETE FROM tasks WHERE id=?", [taskId]);
  return result.affectedRows;
};

export const setTaskCompletion = async (taskId, isCompleted) => {
  const status = isCompleted ? "Done" : "To-Do";
  const [result] = await pool.query("UPDATE tasks SET status=? WHERE id=?", [status, taskId]);
  return result.affectedRows;
};

export const setAssignee = async (taskId, userId) => {
  const [result] = await pool.query("UPDATE tasks SET assignee_id=? WHERE id=?", [userId, taskId]);
  return result.affectedRows;
};