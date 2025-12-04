import { useEffect, useState } from "react";
import { listCollabs, addCollabByEmail, removeCollab, setRole } from "../api/collabApi";

function Collaborators({ projectId }) {
  const [collabs, setCollabs] = useState([]);
  const [form, setForm] = useState({ email: "", role: "Editor" });

  const load = async () => {
    const res = await listCollabs(projectId);
    setCollabs(res.data);
  };

  useEffect(() => {
    if (projectId) load();
    // eslint-disable-next-line
  }, [projectId]);

  const add = async (e) => {
    e.preventDefault();
    if (!form.email) return;
    await addCollabByEmail(projectId, form.email, form.role);
    setForm({ email: "", role: "Editor" });
    load();
  };

  const changeRole = async (userId, role) => {
    await setRole(projectId, userId, role);
    load();
  };

  const remove = async (userId) => {
    await removeCollab(projectId, userId);
    load();
  };

  return (
    <div className="collaborators">
      <h4>Collaborators</h4>
      <form onSubmit={add} style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input placeholder="User email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="Owner">Owner</option>
          <option value="Editor">Editor</option>
          <option value="Viewer">Viewer</option>
        </select>
        <button type="submit">Add</button>
      </form>
      <ul>
        {collabs.map((c) => (
          <li key={c.id} style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span>{c.name || c.email} ({c.email})</span>
            <select value={c.role} onChange={(e) => changeRole(c.id, e.target.value)}>
              <option value="Owner">Owner</option>
              <option value="Editor">Editor</option>
              <option value="Viewer">Viewer</option>
            </select>
            <button type="button" onClick={() => remove(c.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Collaborators;


