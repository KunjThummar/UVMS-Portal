import axiosInstance from '../api/axiosInstance';

export const facultyEventService = {
  getAllEvents: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.search) params.append('search', filters.search);
    if (filters.mine) params.append('mine', 'true');

    const qs = params.toString();
    const url = qs ? `/faculty/events?${qs}` : '/faculty/events';
    const res = await axiosInstance.get(url);
    return res.data;
  },

  getEventById: async (id) => {
    const res = await axiosInstance.get(`/faculty/events/${id}`);
    return res.data;
  },

  createEvent: async (data) => {
    const res = await axiosInstance.post('/faculty/events', data);
    return res.data;
  },

  updateEvent: async (id, data) => {
    const res = await axiosInstance.put(`/faculty/events/${id}`, data);
    return res.data;
  },

  reopenEvent: async (id) => {
    const res = await axiosInstance.patch(`/faculty/events/${id}/reopen`);
    return res.data;
  },

  closeEvent: async (id) => {
    const res = await axiosInstance.patch(`/faculty/events/${id}/close`);
    return res.data;
  },

  archiveEvent: async (id) => {
    const res = await axiosInstance.patch(`/faculty/events/${id}/archive`);
    return res.data;
  },

  notifyStudents: async (id) => {
    const res = await axiosInstance.post(`/faculty/events/${id}/notify`);
    return res.data;
  },

  getApplicationsForEvent: async (eventId, status, semester) => {
    const params = new URLSearchParams();
    if (status && status !== 'All') params.append('status', status);
    if (semester && semester !== 'All') params.append('semester', semester);

    const queryString = params.toString();
    const url = queryString
      ? `/faculty/events/${eventId}/applications?${queryString}`
      : `/faculty/events/${eventId}/applications`;
    const res = await axiosInstance.get(url);
    return res.data;
  },

  approveApplication: async (applicationId) => {
    const res = await axiosInstance.patch(`/faculty/applications/${applicationId}/approve`);
    return res.data;
  },

  rejectApplication: async (applicationId) => {
    const res = await axiosInstance.patch(`/faculty/applications/${applicationId}/reject`);
    return res.data;
  },

  markPresent: async (applicationId) => {
    const res = await axiosInstance.patch(`/faculty/applications/${applicationId}/mark-present`);
    return res.data;
  },

  undoPresent: async (applicationId) => {
    const res = await axiosInstance.patch(`/faculty/applications/${applicationId}/undo-present`);
    return res.data;
  },

  notifyPresentStudents: async (eventId) => {
    const res = await axiosInstance.post(`/faculty/events/${eventId}/notify-present`);
    return res.data;
  },

  getStudentHistory: async (studentId) => {
    const res = await axiosInstance.get(`/applications/student/${studentId}/history`);
    return res.data;
  }
};

export default facultyEventService;
