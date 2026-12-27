import axiosInstance from '../api/axiosInstance';

export const authService = {
  // Unified Email-Based Login
  login: async (email, password) => {
    const res = await axiosInstance.post('/auth/login', { email, password });
    return res.data?.data || res.data;
  },

  // Student Auth
  loginStudent: async (email, password) => {
    const res = await axiosInstance.post('/auth/student/login', { email, password });
    return res.data?.data || res.data;
  },

  registerStudent: async (data) => {
    const res = await axiosInstance.post('/auth/student/register', data);
    return res.data?.data || res.data;
  },

  // Faculty Auth
  loginFaculty: async (email, password) => {
    const res = await axiosInstance.post('/auth/faculty/login', { email, password });
    return res.data?.data || res.data;
  },

  registerFaculty: async (data) => {
    const res = await axiosInstance.post('/auth/faculty/register', data);
    return res.data?.data || res.data;
  },

  // Admin Auth
  loginAdmin: async (email, password) => {
    const res = await axiosInstance.post('/auth/admin/login', { email, password });
    return res.data?.data || res.data;
  },

  // Fetch Current Logged-in User
  getMe: async () => {
    const res = await axiosInstance.get('/auth/me');
    return res.data;
  },

  // Logout
  logout: async () => {
    const res = await axiosInstance.post('/auth/logout');
    return res.data;
  },

  // Forgot Password (sends email link)
  forgotPassword: async (email) => {
    const res = await axiosInstance.post('/auth/forgot-password', { email });
    return res.data;
  },

  // Reset Password (submits new password with token)
  resetPassword: async (token, newPassword) => {
    const res = await axiosInstance.post(`/auth/reset-password?token=${encodeURIComponent(token)}`, {
      newPassword,
    });
    return res.data;
  },

  // First-Login Change Password
  firstLoginChangePassword: async (newPassword) => {
    const res = await axiosInstance.post('/auth/first-login-change-password', { newPassword });
    return res.data?.data || res.data;
  },
};

export default authService;
