import axios from 'axios';

const API_BASE_URL =
  process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL
});

// Attach JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('zomato_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Global 401 handling
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  validateToken: () => api.post('/auth/validate')
};

export const uploadAPI = {
  uploadExcel: (formData) =>
    api.post('/upload/excel', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  checkHealth: () => api.get('/health')
};

export default api;
