import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTasks, createTask, updateTask } from "../api/taskApi";
import Navbar from "../components/Navbar";
import SubtaskList from "../components/SubtaskList";
import Collaborators from "../components/Collaborators";
import "./ProjectDetails.css";

function ProjectDetails({ currentUserId }) {
  const { projectId } = useParams();
  console.log("Project ID from URL:", projectId);
  useEffect(() => {
  console.log("Project ID from URL (useEffect):", projectId);
}, [projectId]);

  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    assigneeId: "",
    status: "To-Do",
  });
  const [editingTask, setEditingTask] = useState(null);

  // Filters and Sorts
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("deadlineAsc");

  const [users, setUsers] = useState([]); // You can fetch users or pass as prop if needed

  useEffect(() => {
    loadTasks();
    // loadUsers(); // Implement user loading if needed
    // eslint-disable-next-line
  }, []);

  const loadTasks = async () => {
    try {
      const res = await getTasks(projectId);
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setForm({
      title: task.title,
      description: task.description,
      dueDate: task.due_date,
      assigneeId: task.assigneeId || "",
      status: task.status || "To-Do",
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: form.title,
        description: form.description,
        due_date: form.dueDate, // snake_case as backend expects
        assignee_id: form.assigneeId ? Number(form.assigneeId) : null,
        status: form.status,
        project_id: Number(projectId),
      };
      await updateTask(editingTask.id, payload);
      setEditingTask(null);
      setForm({
        title: "",
        description: "",
        dueDate: "",
        assigneeId: "",
        status: "To-Do",
      });
      loadTasks();
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    const payload = {
      title: form.title,
      description: form.description,
      due_date: form.dueDate, // snake_case as backend expects
      assignee_id: form.assigneeId ? Number(form.assigneeId) : null,
      status: form.status,
      project_id: Number(projectId),
    };

    try {
      console.log("Sending payload:", payload); // Debugging
      await createTask(payload);
      setForm({
        title: "",
        description: "",
        dueDate: "",
        assigneeId: "",
        status: "To-Do",
      });
      loadTasks();
    } catch (err) {
      console.error("Error creating task:", err.response?.data || err.message);
      alert(err.response?.data?.msg || "Failed to create task");
    }
  };

  // Filters
  const filteredTasks = tasks.filter((task) => {
    if (filter === "myTasks") return task.assigneeId === currentUserId;
    if (filter === "overdue") return new Date(task.due_date) < new Date();
    if (filter === "completed") return task.status === "Done";
    if (filter === "todo") return task.status === "To-Do";
    return true;
  });

  // Sorting
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sort === "deadlineAsc") return new Date(a.due_date) - new Date(b.due_date);
    if (sort === "deadlineDesc") return new Date(b.due_date) - new Date(a.due_date);
    if (sort === "priorityAsc") return (a.priority || 100) - (b.priority || 100);
    if (sort === "priorityDesc") return (b.priority || 0) - (a.priority || 0);
    return 0;
  });

  return (
    <div className="project-details-container">
      <Navbar />
      <div className="main-content">
        <h2>Project Tasks Dashboard</h2>

        {/* Dashboard Overview */}
        <div className="dashboard-overview">
          <div>Total Tasks: {tasks.length}</div>
          <div>Completed: {tasks.filter((t) => t.status === "Done").length}</div>
          <div>
            Overdue:{" "}
            {tasks.filter((t) => new Date(t.due_date) < new Date() && t.status !== "Done").length}
          </div>
          <div>Pending: {tasks.filter((t) => t.status !== "Done").length}</div>
        </div>

        {/* Task Form */}
        <form className="task-form" onSubmit={editingTask ? handleUpdate : handleAdd}>
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            required
          />

          {/* User Assignment */}
          <select
            value={form.assigneeId}
            onChange={(e) => setForm({ ...form, assigneeId: e.target.value })}
          >
            <option value="">Assign to...</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>

          {/* Status */}
          <select
            value={form.status || "To-Do"}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="To-Do">To-Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>

          <button type="submit">{editingTask ? "Update Task" : "Add Task"}</button>
          {editingTask && (
            <button
              type="button"
              onClick={() => {
                setEditingTask(null);
                setForm({
                  title: "",
                  description: "",
                  dueDate: "",
                  assigneeId: "",
                  status: "To-Do",
                });
              }}
              className="cancel-btn"
            >
              Cancel
            </button>
          )}
        </form>

        {/* Filter and Sort Controls */}
        <div className="task-filter-sort">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Tasks</option>
            <option value="myTasks">My Tasks</option>
            <option value="overdue">Overdue</option>
            <option value="completed">Completed</option>
            <option value="todo">To-Do</option>
          </select>

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="deadlineAsc">Deadline Ascending</option>
            <option value="deadlineDesc">Deadline Descending</option>
            <option value="priorityAsc">Priority Ascending</option>
            <option value="priorityDesc">Priority Descending</option>
          </select>
        </div>

        {/* Collaborators */}
        <Collaborators projectId={Number(projectId)} />

        {/* Task List */}
        <ul className="task-list">
          {sortedTasks.map((t) => (
            <li key={t.id} className={`task-list-item ${t.status.toLowerCase().replace(" ", "-")}`}>
              <div>
                <strong>{t.title}</strong>
                <div>{t.description}</div>
                <span>Due: {t.due_date}</span>
                <div>Assignee: {users.find((u) => u.id === t.assigneeId)?.name || "Unassigned"}</div>
                <div>Status: {t.status}</div>
                <div>Priority: {t.priority || "None"}</div>
                <SubtaskList taskId={t.id} />
              </div>
              <div className="task-actions">
                <button type="button" onClick={() => handleEdit(t)}>
                  Edit
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ProjectDetails;
