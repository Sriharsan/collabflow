import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const getTasks = (projectId) => API.get(`/tasks/${projectId}`);
export const createTask = (data) => API.post("/tasks", data);
export const updateTask = (taskId, updates) => API.put(`/tasks/${taskId}`, updates);
export const deleteTask = (taskId) => API.delete(`/tasks/${taskId}`);
export const toggleTaskCompletion = (taskId, isCompleted) =>
  API.patch(`/tasks/${taskId}/toggle`, { isCompleted });
export const assignTask = (taskId, userId) => API.patch(`/tasks/${taskId}/assign`, { userId });
export const unassignTask = (taskId) => API.patch(`/tasks/${taskId}/unassign`);





