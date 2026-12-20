import axios from "./axios";

const api = {
  // Login API
  login: (data) => axios.post("/auth/login", data),

  // Register API
  register: (data) => axios.post("/auth/register", data),

  // AI Job Analysis API
  analyzeJob: (data) => axios.post("/job-analysis/analyze", data),
};

export default api;