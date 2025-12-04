import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api/subtasks" });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const listSubtasks = (taskId) => API.get(`/${taskId}`);
export const createSubtask = (taskId, data) => API.post(`/${taskId}`, data);
export const updateSubtask = (subtaskId, data) => API.put(`/${subtaskId}`, data);
export const deleteSubtask = (subtaskId) => API.delete(`/${subtaskId}`);


