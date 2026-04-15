import axios from "axios";
// Use Vite env var for backend URL; fallback to local dev
const rawBackend = (import.meta.env?.VITE_BACKEND_URL || "http://localhost:5000");
const backend = rawBackend.replace(/\/+$/g, "");
const API = axios.create({ baseURL: backend + "/api" });

API.interceptors.request.use((req) => {
  if (localStorage.getItem("userInfo")) {
    req.headers.Authorization = `Bearer ${JSON.parse(localStorage.getItem("userInfo")).token}`;
  }
  return req;
});

export const applyJob = (jobId) => API.post(`/applications/${jobId}`);
export const getMyApplications = (page, limit) => API.get(`/applications/my?page=${page}&limit=${limit}`);
export const getRecruiterApplications = (page, limit) => API.get(`/applications/recruiter?page=${page}&limit=${limit}`);
export const getApplicationsByJob = (jobId, page, limit) => API.get(`/applications/job/${jobId}?page=${page}&limit=${limit}`);
export const getApplications = (page, limit) => API.get(`/applications/all?page=${page}&limit=${limit}`);
export const updateApplicationStatus = (id, status) => API.put(`/applications/${id}`, status);
