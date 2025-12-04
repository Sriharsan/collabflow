import axios from "axios";
const API = "http://localhost:5000/api/projects";

const authHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

export const getProjects = () => axios.get(API, authHeader());
export const createProject = (data) => axios.post(API, data, authHeader());
export const getProjectStats = (projectId) => axios.get(`${API}/${projectId}/stats`, authHeader());
