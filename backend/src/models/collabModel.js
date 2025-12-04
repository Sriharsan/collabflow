import pool from "../config/db.js";

export const addCollaborator = async (projectId, userId, role) => {
  const [existing] = await pool.query(
    "SELECT id FROM project_collaborators WHERE project_id=? AND user_id=?",
    [projectId, userId]
  );
  if (existing.length) {
    const [upd] = await pool.query(
      "UPDATE project_collaborators SET role=? WHERE project_id=? AND user_id=?",
      [role, projectId, userId]
    );
    return existing[0].id || upd.insertId;
  }
  const [res] = await pool.query(
    "INSERT INTO project_collaborators (project_id, user_id, role) VALUES (?,?,?)",
    [projectId, userId, role]
  );
  return res.insertId;
};

export const removeCollaborator = async (projectId, userId) => {
  const [res] = await pool.query(
    "DELETE FROM project_collaborators WHERE project_id=? AND user_id=?",
    [projectId, userId]
  );
  return res.affectedRows;
};

export const listCollaborators = async (projectId) => {
  const [rows] = await pool.query(
    `SELECT u.id, u.name, u.email, pc.role
     FROM project_collaborators pc
     JOIN users u ON u.id = pc.user_id
     WHERE pc.project_id=?`,
    [projectId]
  );
  return rows;
};

export const updateRole = async (projectId, userId, role) => {
  const [res] = await pool.query(
    "UPDATE project_collaborators SET role=? WHERE project_id=? AND user_id=?",
    [role, projectId, userId]
  );
  return res.affectedRows;
};


