import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('uvms_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle 401 Unauthorized
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const url = error.config?.url || '';
      const isPublicAuthRequest =
        url.includes('/auth/login') ||
        url.includes('/auth/student/login') ||
        url.includes('/auth/faculty/login') ||
        url.includes('/auth/admin/login') ||
        url.includes('/auth/forgot-password') ||
        url.includes('/auth/reset-password');

      if (!isPublicAuthRequest) {
        localStorage.removeItem('uvms_token');
        localStorage.removeItem('uvms_role');
        localStorage.removeItem('uvms_user');
        localStorage.removeItem('uvms_first_login');
        window.location.href = '/';
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
