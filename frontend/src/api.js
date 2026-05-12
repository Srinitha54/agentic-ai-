import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getLiveDashboard = () => api.get('/dashboard/live');
export const getAnalyticsHistory = (period) => api.get(`/analytics/history?period=${period}`);
export const getDevices = () => api.get('/devices');
export const toggleDevice = (id) => api.patch(`/devices/${id}`);
export const getBillingSummary = () => api.get('/billing/summary');

export default api;
