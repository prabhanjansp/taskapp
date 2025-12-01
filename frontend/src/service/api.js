import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 Making ${config.method?.toUpperCase()} request to:`, config.url);
    console.log('📤 Request data:', config.data);
    console.log('🔍 Request params:', config.params);
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('✅ Response received:', {
      status: response.status,
      url: response.config.url,
      data: response.data
    });
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message
    });

    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.message || `Server error: ${error.response.status} - ${error.response.statusText}`;
      return Promise.reject(new Error(message));
    } else if (error.request) {
      // Request made but no response received
      console.error('🌐 Network error - No response received:', error.request);
      return Promise.reject(new Error('Network error: Unable to connect to server. Please check if the backend is running.'));
    } else {
      // Something else happened
      return Promise.reject(new Error('Request configuration error: ' + error.message));
    }
  }
);


export const taskAPI = {
  // Get tasks with filters
  getTasks: (params = {}) => {
    console.log('📋 Fetching tasks with params:', params);
    return api.get('/tasks', { params });
  },
  
  // Get single task
  getTask: (id) => api.get(`/tasks/${id}`),
  
  // Create task
  createTask: (taskData) => {
    console.log('🆕 Creating task:', taskData);
    return api.post('/tasks', taskData);
  },
  
  // Update task
  updateTask: (id, taskData) => api.put(`/tasks/${id}`, taskData),
  
  // Delete task
  deleteTask: (id) => api.delete(`/tasks/${id}`),
};

// Test connection on startup
export const testConnection = async () => {
  try {
    console.log('🔌 Testing connection to backend...');
    const response = await api.get('/health');
    console.log('✅ Backend connection successful:', response.data);
    return true;
  } catch (error) {
    console.error('❌ Backend connection failed:', error.message);
    return false;
  }
};

export default api;