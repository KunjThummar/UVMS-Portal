import axiosInstance from '../api/axiosInstance';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const galleryService = {
  listImages: async () => {
    const res = await axiosInstance.get('/gallery');
    return res.data?.data || [];
  },

  getImageUrl: (id) => `${API_BASE_URL}/gallery/${id}/image`,

  uploadImage: async (formData) => {
    const res = await axiosInstance.post('/gallery', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  },

  deleteImage: async (id) => {
    const res = await axiosInstance.delete(`/gallery/${id}`);
    return res.data;
  },
};

export default galleryService;
