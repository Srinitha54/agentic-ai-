import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

// LIVE DASHBOARD
export const getLiveDashboard = () =>
  api.get("/api/v1/dashboard/live");

// ANALYTICS HISTORY
export const getAnalyticsHistory = (period) =>
  api.get(`/api/v1/analytics/history?period=${period}`);

// DEVICES
export const getDevices = () =>
  api.get("/api/v1/devices");

// TOGGLE DEVICE
export const toggleDevice = (id) =>
  api.patch(`/api/v1/devices/${id}`);

// BILLING
export const getBillingSummary = () =>
  api.get("/api/v1/billing/summary");

export default api;
export const chatWithAI = (message) =>
  api.post("/api/v1/chat", {
    message,
  });

export const askEnergyQuestion = (question) =>
  api.post("/api/v1/qa", {
    question,
  });
export const askDeviceAgent = (message) =>
  api.post("/api/v1/agent", {
    message,
  });

