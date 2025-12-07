'use client';

import { useEffect } from 'react';
import styles from '../styles/Lightbox.module.css';

export default function Lightbox({ image, onClose, allPhotos, currentIndex, onNavigate }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const handleArrowKeys = (e) => {
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onNavigate(currentIndex - 1);
      } else if (e.key === 'ArrowRight' && currentIndex < allPhotos.length - 1) {
        onNavigate(currentIndex + 1);
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('keydown', handleArrowKeys);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('keydown', handleArrowKeys);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, currentIndex, allPhotos.length, onNavigate]);

  const handlePrevious = () => {
    if (currentIndex > 0) {
      onNavigate(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < allPhotos.length - 1) {
      onNavigate(currentIndex + 1);
    }
  };

  return (
    <div className={styles.lightbox} onClick={onClose}>
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          ✕
        </button>

        {/* Previous Button */}
        {currentIndex > 0 && (
          <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={handlePrevious} aria-label="Previous">
            ‹
          </button>
        )}

        {/* Image */}
        <div className={styles.imageContainer}>
          <img src={image.src} alt={image.title} className={styles.image} />
        </div>

        {/* Next Button */}
        {currentIndex < allPhotos.length - 1 && (
          <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={handleNext} aria-label="Next">
            ›
          </button>
        )}

        {/* Image Info */}
        <div className={styles.info}>
          <h3 className={styles.title}>{image.title}</h3>
          <p className={styles.description}>{image.description}</p>
          <p className={styles.counter}>
            {currentIndex + 1} / {allPhotos.length}
          </p>
        </div>
      </div>
    </div>
  );
}
