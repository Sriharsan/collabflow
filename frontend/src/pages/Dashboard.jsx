import { useEffect, useState } from "react";
import { getProjects, getProjectStats } from "../api/projectApi";
import Navbar from "../components/Navbar";
import { DonutChart, BarChart } from "../components/Charts";
import "./Dashboard.css";

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [statsByProject, setStatsByProject] = useState({});

  useEffect(() => {
    (async () => {
      try {
        const res = await getProjects();
        setProjects(res.data);
        const statsEntries = await Promise.all(
          res.data.map(async (p) => {
            const s = await getProjectStats(p.id);
            return [p.id, s.data];
          })
        );
        setStatsByProject(Object.fromEntries(statsEntries));
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  const totals = Object.values(statsByProject).reduce(
    (acc, s) => ({
      total: acc.total + (s?.total || 0),
      completed: acc.completed + (s?.completed || 0),
      overdue: acc.overdue + (s?.overdue || 0),
      pending: acc.pending + (s?.pending || 0),
    }),
    { total: 0, completed: 0, overdue: 0, pending: 0 }
  );

  const donutData = [
    { label: "Completed", value: totals.completed, color: "#22c55e" },
    { label: "Pending", value: totals.pending, color: "#f59e0b" },
    { label: "Overdue", value: totals.overdue, color: "#ef4444" },
  ];

  const barItems = projects.map((p) => {
    const s = statsByProject[p.id] || {};
    return { label: p.name, value: s.total || 0, color: "#3b82f6" };
  });

  // two charts only per user's request

  return (
    <div className="projects-container">
      <Navbar />
      <div className="main-content">
        <h2>Dashboard</h2>
        <div className="charts-row">
          <div className="card">
            <h4 style={{ marginTop: 0, marginBottom: 12 }}>Overall Status</h4>
            <DonutChart data={donutData} centerLabel={`Total ${totals.total}`} />
          </div>
          <div className="card">
            <h4 style={{ marginTop: 0, marginBottom: 12 }}>Tasks per Project</h4>
            <BarChart items={barItems} />
          </div>
          
        </div>
        <h3>Per Project</h3>
        <div className="project-cards-container">
          {projects.map((p) => {
            const s = statsByProject[p.id] || {};
            return (
              <div key={p.id} className="project-card">
                <div className="card-content">
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <small>Deadline: {p.deadline || "-"}</small>
                </div>
                <div className="card-actions">
                  <div>Total: {s.total || 0}</div>
                  <div>Done: {s.completed || 0}</div>
                  <div>Overdue: {s.overdue || 0}</div>
                  <a href={`/projects/${p.id}`} className="view-link">Open</a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;


