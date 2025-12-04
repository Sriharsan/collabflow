import { useEffect, useState } from "react";
import { listSubtasks, createSubtask, updateSubtask, deleteSubtask } from "../api/subtaskApi";

function SubtaskList({ taskId }) {
  const [subtasks, setSubtasks] = useState([]);
  const [title, setTitle] = useState("");

  const load = async () => {
    const res = await listSubtasks(taskId);
    setSubtasks(res.data);
  };

  useEffect(() => {
    if (taskId) load();
    // eslint-disable-next-line
  }, [taskId]);

  const add = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await createSubtask(taskId, { title });
    setTitle("");
    load();
  };

  const toggle = async (s) => {
    const isDone = s.status === "Done";
    await updateSubtask(s.id, { status: isDone ? "To-Do" : "Done" });
    load();
  };

  const remove = async (s) => {
    await deleteSubtask(s.id);
    load();
  };

  return (
    <div className="subtasks">
      <form onSubmit={add} className="subtask-form">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add subtask" />
        <button type="submit">Add</button>
      </form>
      <ul className="subtask-list">
        {subtasks.map((s) => (
          <li key={s.id} className={`subtask-item ${s.status === "Done" ? "done" : ""}`}>
            <span>{s.title}</span>
            <div className="subtask-actions">
              <button type="button" onClick={() => toggle(s)}>{s.status === "Done" ? "Mark To-Do" : "Mark Done"}</button>
              <button type="button" onClick={() => remove(s)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SubtaskList;


