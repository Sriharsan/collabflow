import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api/collabs" });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const listCollabs = (projectId) => API.get(`/${projectId}`);
export const addCollabByEmail = (projectId, email, role) => API.post(`/${projectId}`, { email, role });
export const removeCollab = (projectId, userId) => API.delete(`/${projectId}`, { data: { userId } });
export const setRole = (projectId, userId, role) => API.patch(`/${projectId}/role`, { userId, role });


