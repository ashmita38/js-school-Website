'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../../../styles/AdminDashboard.module.css';
import PhotoUpload from '../../../components/admin/PhotoUpload';
import NoticeEventManager from '../../../components/admin/NoticeEventManager';
import ContactSubmissions from '../../../components/admin/ContactSubmissions';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('photos');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push('/admin');
  };

  if (!isAuthenticated) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <div className={styles.dashboard}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Admin Dashboard</h1>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'photos' ? styles.active : ''}`}
          onClick={() => setActiveTab('photos')}
        >
          📷 Photo Gallery
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'notices' ? styles.active : ''}`}
          onClick={() => setActiveTab('notices')}
        >
          📢 Notices & Events
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'contacts' ? styles.active : ''}`}
          onClick={() => setActiveTab('contacts')}
        >
          📋 Contact Submissions
        </button>
      </div>

      {/* Content Area */}
      <div className={styles.content}>
        {activeTab === 'photos' && <PhotoUpload />}
        {activeTab === 'notices' && <NoticeEventManager />}
        {activeTab === 'contacts' && <ContactSubmissions />}
      </div>
    </div>
  );
}
