import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// JWT Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jansahayak_token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Authentication APIs
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),

  register: (userData) => api.post('/auth/register', userData),

  getCurrentUser: () => api.get('/auth/me'),
};

// Scheme APIs
export const schemeAPI = {
  getAllSchemes: (params) =>
    api.get('/schemes', { params }),

  getSchemeById: (id) =>
    api.get(`/schemes/${id}`),

  getRecommendations: (profile) =>
    api.post('/schemes/recommend', profile),
};

// Grievance APIs
export const grievanceAPI = {
  submitGrievance: (data) =>
    api.post('/grievances', data),

  getGrievances: (params) =>
    api.get('/grievances', { params }),

  getGrievanceById: (id) =>
    api.get(`/grievances/${id}`),

  updateStatus: (id, payload) =>
    api.put(`/grievances/${id}/status`, payload),
};

// Analytics APIs
export const analyticsAPI = {
  getStats: () =>
    api.get('/analytics'),
};

// Chat API
export const chatAPI = {
  sendQuery: (data) =>
    api.post('/chat/query', data),
};

// ========================================
// JAN AADHAAR API
// Express backend runs on port 5000
// ========================================

export const janAadhaarAPI = {
  lookup: (janAadhaarId) => {
    return axios.get(
      `http://localhost:5000/api/janaadhaar/lookup/${janAadhaarId}`
    );
  },
};

export default api;