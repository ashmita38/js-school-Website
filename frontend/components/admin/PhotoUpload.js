'use client';

import { useState, useEffect } from 'react';
import styles from '../../styles/PhotoUpload.module.css';

export default function PhotoUpload() {
  const [photos, setPhotos] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'school',
    file: null
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPhotos();
  }, []);

  const fetchPhotos = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/photos', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });
      const data = await response.json();
      if (response.ok) {
        setPhotos(data);
      }
    } catch (err) {
      console.error('Failed to fetch photos:', err);
    }
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, file: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('category', formData.category);
    data.append('photo', formData.file);

    try {
      const response = await fetch('http://localhost:5000/api/admin/upload-photo', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: data
      });

      const result = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: 'Photo uploaded successfully!' });
        setFormData({ title: '', description: '', category: 'school', file: null });
        document.getElementById('photoFile').value = '';
        fetchPhotos();
      } else {
        setMessage({ type: 'error', text: result.message || 'Upload failed' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Connection error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this photo?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/admin/photos/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Photo deleted successfully!' });
        fetchPhotos();
      } else {
        setMessage({ type: 'error', text: 'Failed to delete photo' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Connection error' });
    }
  };

  return (
    <div className={styles.container}>
      <h2>Upload Photos</h2>

      {message.text && (
        <div className={`${styles.message} ${styles[message.type]}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="title">Photo Title *</label>
          <input
            type="text"
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            disabled={loading}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
            disabled={loading}
            rows="3"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            required
            disabled={loading}
          >
            <option value="school">School & Activities</option>
            <option value="event">Events</option>
            <option value="notice">Notices</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="photoFile">Photo File *</label>
          <input
            type="file"
            id="photoFile"
            accept="image/*"
            onChange={handleFileChange}
            required
            disabled={loading}
          />
        </div>

        <button type="submit" className={styles.submitBtn} disabled={loading}>
          {loading ? 'Uploading...' : 'Upload Photo'}
        </button>
      </form>

      {/* Photos List */}
      <div className={styles.photosList}>
        <h3>Uploaded Photos ({photos.length})</h3>
        <div className={styles.photosGrid}>
          {photos.map((photo) => (
            <div key={photo.id} className={styles.photoCard}>
              <img src={`http://localhost:5000${photo.image_url}`} alt={photo.title} />
              <div className={styles.photoInfo}>
                <h4>{photo.title}</h4>
                <p>{photo.description}</p>
                <span className={styles.category}>{photo.category}</span>
                <button
                  onClick={() => handleDelete(photo.id)}
                  className={styles.deleteBtn}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
