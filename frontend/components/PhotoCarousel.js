'use client';

import { useEffect, useState, useRef } from 'react';
import styles from '../styles/PhotoCarousel.module.css';

const carouselPhotos = [
  { src: '/school/photos/carousel/main.jpg', caption: 'Welcome to Vidya Shilpa Academy' },
  { src: '/school/photos/carousel/class3.jpg', caption: 'Quality Education for All' },
  { src: '/school/photos/carousel/dance class.jpg', caption: 'Cultural Activities & Dance' },
  { src: '/school/photos/carousel/BLEbatch 2081.jpg', caption: 'BLE Batch 2081 - Our Pride' },
  { src: '/school/photos/carousel/toppers.jpg', caption: 'Celebrating Academic Excellence' },
  { src: '/school/photos/carousel/ukgstudent.jpg', caption: 'Nurturing Young Minds' },
  { src: '/school/photos/carousel/trafficrules.jpg', caption: 'Learning Safety & Discipline' },
];

export default function PhotoCarousel() {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => {
      setIndex((prev) => (prev + 1) % carouselPhotos.length);
    }, 5000);
    return () => resetTimeout();
  }, [index]);

  const resetTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const goToSlide = (slideIndex) => {
    setIndex(slideIndex);
  };

  const previousSlide = () => {
    setIndex((i) => (i - 1 + carouselPhotos.length) % carouselPhotos.length);
  };

  const nextSlide = () => {
    setIndex((i) => (i + 1) % carouselPhotos.length);
  };

  return (
    <div className={styles.carousel}>
      <div 
        className={styles.carouselInner} 
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {carouselPhotos.map((photo, i) => (
          <div key={i} className={styles.slide}>
            <img 
              src={photo.src} 
              alt={photo.caption} 
              className={styles.image}
            />
            <div className={styles.caption}>
              <h2>{photo.caption}</h2>
            </div>
          </div>
        ))}
      </div>
      
      {/* Navigation Buttons */}
      <button 
        className={`${styles.navButton} ${styles.prev}`} 
        onClick={previousSlide}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button 
        className={`${styles.navButton} ${styles.next}`} 
        onClick={nextSlide}
        aria-label="Next slide"
      >
        ›
      </button>

      {/* Dots Indicator */}
      <div className={styles.dots}>
        {carouselPhotos.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === index ? styles.active : ''}`}
            onClick={() => goToSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
