import pool from "../config/db.js";

export const createSubtask = async (taskId, title, status = "To-Do") => {
  const [result] = await pool.query(
    "INSERT INTO subtasks (task_id, title, status) VALUES (?,?,?)",
    [taskId, title, status]
  );
  return result.insertId;
};

export const getSubtasksByTask = async (taskId) => {
  const [rows] = await pool.query("SELECT * FROM subtasks WHERE task_id=?", [taskId]);
  return rows;
};

export const updateSubtaskById = async (subtaskId, updates) => {
  const fields = [];
  const values = [];
  const allowed = { title: "title", status: "status" };
  Object.entries(updates).forEach(([key, val]) => {
    if (allowed[key] !== undefined) {
      fields.push(`${allowed[key]} = ?`);
      values.push(val);
    }
  });
  if (!fields.length) return 0;
  values.push(subtaskId);
  const [result] = await pool.query(`UPDATE subtasks SET ${fields.join(", ")} WHERE id = ?`, values);
  return result.affectedRows;
};

export const deleteSubtaskById = async (subtaskId) => {
  const [result] = await pool.query("DELETE FROM subtasks WHERE id=?", [subtaskId]);
  return result.affectedRows;
};

