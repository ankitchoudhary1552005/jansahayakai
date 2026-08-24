import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach JWT Token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('jansahayak_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getCurrentUser: () => api.get('/auth/me'),
};

export const schemeAPI = {
  getAllSchemes: (params) => api.get('/schemes', { params }),
  getSchemeById: (id) => api.get(`/schemes/${id}`),
  getRecommendations: (profile) => api.post('/schemes/recommend', profile),
};

export const grievanceAPI = {
  submitGrievance: (data) => api.post('/grievances', data),
  getGrievances: (params) => api.get('/grievances', { params }),
  getGrievanceById: (id) => api.get(`/grievances/${id}`),
  updateStatus: (id, payload) => api.put(`/grievances/${id}/status`, payload),
};

export const analyticsAPI = {
  getStats: () => api.get('/analytics'),
};

export const chatAPI = {
  sendQuery: (data) => api.post('/chat/query', data),
};

export const janAadhaarAPI = {
  lookup: (janAadhaarId) => api.get(`/janaadhaar/lookup/${janAadhaarId}`),
};

export default api;
