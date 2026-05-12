import axios from "axios";

const api = axios.create({
  baseURL: "https://volstream-c2ao.vercel.app",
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
