'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles['navbar-container']}>
        <Link href="/" className={styles['navbar-logo']} onClick={closeMenu}>
          <img src="/school/logo.svg" alt="Vidya Shilpa Academy Logo" />
          <span>Vidya Shilpa Academy</span>
        </Link>

        <button 
          className={styles['navbar-toggle']} 
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? '✕' : '☰'}
        </button>

        <div className={`${styles['navbar-menu']} ${isOpen ? styles.open : ''}`}>
          <Link href="/" className={styles['navbar-link']} onClick={closeMenu}>
            Home
          </Link>
          <Link href="#about" className={styles['navbar-link']} onClick={closeMenu}>
            About Us
          </Link>
          <Link href="#gallery" className={styles['navbar-link']} onClick={closeMenu}>
            Gallery
          </Link>
          <Link href="#contact" className={styles['navbar-link']} onClick={closeMenu}>
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
