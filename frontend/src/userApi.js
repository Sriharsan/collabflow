// src/api/userApi.js
import axios from "axios";

const API = "http://localhost:5000/api/auth";

const authHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

export const getUser = () => axios.get(`${API}/me`, authHeader());
