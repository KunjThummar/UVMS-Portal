import React, { useState, useEffect } from 'react';
import galleryService from '../../services/galleryService';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Loader from '../../components/common/Loader';
import { ImagePlus, Trash2, Image as ImageIcon, Upload } from 'lucide-react';

const CATEGORIES = ['Past Event', 'Campus', 'Awards', 'Other'];

export const AdminGalleryPage = () => {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);

  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState('Past Event');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { showSuccess, showError } = useToast();

  const fetchImages = async () => {
    setIsLoading(true);
    try {
      const data = await galleryService.listImages();
      setImages(Array.isArray(data) ? data : []);
    } catch {
      showError('Failed to load gallery images');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      showError('Please choose an image file');
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('title', title.trim());
      formData.append('caption', caption.trim());
      formData.append('category', category);

      await galleryService.uploadImage(formData);
      showSuccess('Image added to home page gallery');

      setTitle('');
      setCaption('');
      setCategory('Past Event');
      setSelectedFile(null);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl('');
      e.target.reset();

      await fetchImages();
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await galleryService.deleteImage(deleteTarget._id);
      setImages((prev) => prev.filter((item) => item._id !== deleteTarget._id));
      showSuccess('Image permanently removed from database');
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to delete image');
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>Event & Campus Gallery</h1>
        <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
          Upload photos of past university events to display on the home page. Deleted images are permanently removed from the database.
        </p>
      </div>

      {/* Upload Form Card */}
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
          <ImagePlus size={20} color="#2563eb" />
          <h2 style={{ fontSize: '17px', fontWeight: 700, color: '#0f172a' }}>Add New Gallery Image</h2>
        </div>

        <form onSubmit={handleUpload} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Event / Photo Title *</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Spoural 2026 Volunteers"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Caption (Optional)</label>
            <input
              type="text"
              className="form-input"
              placeholder="Short description of the moment"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Image File (JPG, PNG, WEBP, max 5MB) *</label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="form-input"
              onChange={handleFileChange}
              required
            />
          </div>

          {previewUrl && (
            <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <img
                src={previewUrl}
                alt="Preview"
                style={{ width: '140px', height: '90px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #e2e8f0' }}
              />
              <span style={{ fontSize: '13px', color: '#64748b' }}>
                {selectedFile?.name} ({Math.round((selectedFile?.size || 0) / 1024)} KB)
              </span>
            </div>
          )}

          <div style={{ gridColumn: '1 / -1' }}>
            <button type="submit" className="btn btn-primary" disabled={isUploading}>
              <Upload size={16} />
              <span>{isUploading ? 'Uploading...' : 'Upload to Gallery'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Existing Images Grid */}
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
          <h2 style={{ fontSize: '17px', fontWeight: 700, color: '#0f172a' }}>
            Published Gallery Images ({images.length})
          </h2>
        </div>

        {isLoading ? (
          <Loader message="Loading gallery..." />
        ) : images.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 16px', color: '#64748b' }}>
            <ImageIcon size={36} color="#94a3b8" style={{ margin: '0 auto 12px' }} />
            <p style={{ fontSize: '14px', fontWeight: 500 }}>No gallery images uploaded yet.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
            {images.map((item) => (
              <div
                key={item._id}
                style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  background: '#ffffff',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ height: '165px', background: '#f1f5f9', overflow: 'hidden' }}>
                  <img
                    src={galleryService.getImageUrl(item._id)}
                    alt={item.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                  <span
                    style={{
                      alignSelf: 'flex-start',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: '#2563eb',
                      background: '#eff6ff',
                      padding: '2px 8px',
                      borderRadius: '9999px',
                    }}
                  >
                    {item.category}
                  </span>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a' }}>{item.title}</h3>
                  {item.caption && (
                    <p style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.5 }}>{item.caption}</p>
                  )}
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setDeleteTarget(item)}
                    style={{
                      marginTop: 'auto',
                      color: '#dc2626',
                      borderColor: '#fecaca',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                    }}
                  >
                    <Trash2 size={14} />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Remove Gallery Image"
        message={`Permanently delete "${deleteTarget?.title}" from the database and home page?`}
        confirmText="Delete Permanently"
        isDestructive
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default AdminGalleryPage;
