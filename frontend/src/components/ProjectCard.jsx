function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="card-content">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <small>Deadline: {project.deadline}</small>
      </div>
      <div className="card-actions">
        <a href={`/projects/${project.id}`} className="view-link">View</a>
      </div>
    </div>
  );
}
export default ProjectCard;
