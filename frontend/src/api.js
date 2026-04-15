import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Register user
export const registerUser = (data) => API.post("/auth/register", data);

// Login user
export const loginUser = (data) => API.post("/auth/login", data);

// =======================
// TASK APIs
// =======================

// Get all tasks
export const getTasks = () => API.get("/tasks");

// Add new task
export const addTask = (data) => API.post("/tasks", data);

// Update task
export const updateTask = (id, data) =>
  API.put(`/tasks/${id}`, data);

// Delete task
export const deleteTask = (id) =>
  API.delete(`/tasks/${id}`);