import { useEffect, useState } from "react";
import { getProjects, createProject } from "../api/projectApi";
import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import "./Projects.css";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", deadline: "" });

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await getProjects();
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name || !form.description || !form.deadline) {
      alert("Please fill all fields!");
      return;
    }
    await createProject(form);
    setForm({ name: "", description: "", deadline: "" });
    loadProjects();
  };

  return (
    <div className="projects-container">
      <Navbar />
      <div className="main-content">
        <h2>My Projects</h2>
        <form className="projects-form" onSubmit={handleAdd}>
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            type="date"
            placeholder="Deadline"
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
          />
          <button type="submit">Add</button>
        </form>
        <div className="project-cards-container">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
