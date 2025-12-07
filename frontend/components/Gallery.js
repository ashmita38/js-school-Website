'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from '../styles/Gallery.module.css';
import Lightbox from './Lightbox';

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPhotos();
  }, []);

  const fetchPhotos = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/photos');
      const data = await response.json();
      if (response.ok) {
        // Convert database photos to match the expected format
        const formattedPhotos = data.map(photo => ({
          id: photo.id,
          src: `http://localhost:5000${photo.image_url}`,
          category: photo.category,
          title: photo.title,
          description: photo.description
        }));
        setPhotos(formattedPhotos);
      }
    } catch (err) {
      console.error('Failed to fetch photos:', err);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { value: 'all', label: 'All Photos' },
    { value: 'school', label: 'School & Activities' },
    { value: 'event', label: 'Events' },
    { value: 'notice', label: 'Notices' },
  ];

  const filteredPhotos = selectedCategory === 'all' 
    ? photos 
    : photos.filter(photo => photo.category === selectedCategory);

  const openLightbox = (photo) => {
    setSelectedImage(photo);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
  };

  if (loading) {
    return (
      <div className={styles.gallery}>
        <div className={styles.header}>
          <p className={styles.subtitle}>Explore our school moments</p>
        </div>
        <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
          Loading photos...
        </div>
      </div>
    );
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.header}>
        <p className={styles.subtitle}>Explore our school moments</p>
      </div>

      {/* Category Filter */}
      <div className={styles.filters}>
        {categories.map((cat) => (
          <button
            key={cat.value}
            className={`${styles.filterBtn} ${selectedCategory === cat.value ? styles.active : ''}`}
            onClick={() => setSelectedCategory(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Photo Grid */}
      <div className={styles.grid}>
        {filteredPhotos.map((photo) => (
          <div 
            key={photo.id} 
            className={styles.photoCard}
            onClick={() => openLightbox(photo)}
          >
            <div className={styles.imageWrapper}>
              <img
                src={photo.src}
                alt={photo.title}
                className={styles.image}
              />
              <div className={styles.overlay}>
                <h3 className={styles.photoTitle}>{photo.title}</h3>
                <p className={styles.photoDesc}>{photo.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPhotos.length === 0 && (
        <div className={styles.noPhotos}>
          <p>No photos found in this category.</p>
        </div>
      )}

      {/* Lightbox */}
      {lightboxOpen && selectedImage && (
        <Lightbox 
          image={selectedImage} 
          onClose={closeLightbox}
          allPhotos={filteredPhotos}
          currentIndex={filteredPhotos.findIndex(p => p.id === selectedImage.id)}
          onNavigate={(index) => setSelectedImage(filteredPhotos[index])}
        />
      )}
    </div>
  );
}
