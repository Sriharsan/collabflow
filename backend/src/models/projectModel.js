import pool from "../config/db.js";

export const createProject = async (name, description, ownerId, deadline = null) => {
  try {
    const [result] = await pool.query(
      "INSERT INTO projects (name,description,owner_id,deadline) VALUES (?,?,?,?)",
      [name, description, ownerId, deadline]
    );
    return result.insertId;
  } catch (err) {
    // Fallback if 'deadline' column doesn't exist in the schema
    if (err && err.code) {
      try {
        const [result2] = await pool.query(
          "INSERT INTO projects (name,description,owner_id) VALUES (?,?,?)",
          [name, description, ownerId]
        );
        return result2.insertId;
      } catch (err2) {
        throw err2;
      }
    }
    throw err;
  }
};

export const getProjectsByUser = async (userId) => {
  const [rows] = await pool.query(
    "SELECT * FROM projects WHERE owner_id=?",
    [userId]
  );
  return rows;
};

export const getProjectTaskStats = async (projectId) => {
  const [totalRows] = await pool.query("SELECT COUNT(*) as total FROM tasks WHERE project_id=?", [projectId]);
  const [doneRows] = await pool.query("SELECT COUNT(*) as done FROM tasks WHERE project_id=? AND status='Done'", [projectId]);
  const [overdueRows] = await pool.query(
    "SELECT COUNT(*) as overdue FROM tasks WHERE project_id=? AND status!='Done' AND due_date < CURRENT_DATE()",
    [projectId]
  );
  return {
    total: totalRows[0]?.total || 0,
    completed: doneRows[0]?.done || 0,
    overdue: overdueRows[0]?.overdue || 0,
    pending: (totalRows[0]?.total || 0) - (doneRows[0]?.done || 0),
  };
};
