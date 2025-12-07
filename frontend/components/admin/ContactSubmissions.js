'use client';

import { useState, useEffect } from 'react';
import styles from '../../styles/ContactSubmissions.module.css';

export default function ContactSubmissions() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      console.log('Fetching contacts with token:', token ? 'Token exists' : 'No token');
      
      const response = await fetch('http://localhost:5000/api/admin/contacts', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);
      
      if (response.ok) {
        setSubmissions(data);
        console.log('Submissions loaded:', data.length);
      } else {
        if (response.status === 401) {
          setMessage({ type: 'error', text: 'Session expired. Please logout and login again.' });
        } else {
          setMessage({ type: 'error', text: data.message || 'Failed to fetch submissions' });
        }
        console.error('Error fetching submissions:', data);
      }
    } catch (err) {
      console.error('Failed to fetch submissions:', err);
      setMessage({ type: 'error', text: 'Connection error: ' + err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this submission?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/admin/contacts/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Submission deleted successfully!' });
        fetchSubmissions();
      } else {
        setMessage({ type: 'error', text: 'Failed to delete submission' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Connection error' });
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className={styles.loading}>Loading submissions...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Contact Form Submissions</h2>
        <span className={styles.count}>Total: {submissions.length}</span>
      </div>

      {message.text && (
        <div className={`${styles.message} ${styles[message.type]}`}>
          {message.text}
        </div>
      )}

      {submissions.length === 0 ? (
        <div className={styles.empty}>
          <p>No contact submissions yet.</p>
        </div>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Contact Number</th>
                <th>Submitted At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((submission) => (
                <tr key={submission.id}>
                  <td>{submission.id}</td>
                  <td className={styles.name}>{submission.name}</td>
                  <td className={styles.email}>
                    <a href={`mailto:${submission.email}`}>{submission.email}</a>
                  </td>
                  <td className={styles.contact}>
                    <a href={`tel:${submission.contact}`}>{submission.contact}</a>
                  </td>
                  <td className={styles.date}>{formatDate(submission.submitted_at)}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(submission.id)}
                      className={styles.deleteBtn}
                      title="Delete submission"
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Summary Cards */}
      <div className={styles.summary}>
        <div className={styles.summaryCard}>
          <div className={styles.summaryIcon}>📊</div>
          <div className={styles.summaryContent}>
            <h3>Total Submissions</h3>
            <p className={styles.summaryValue}>{submissions.length}</p>
          </div>
        </div>
        <div className={styles.summaryCard}>
          <div className={styles.summaryIcon}>📅</div>
          <div className={styles.summaryContent}>
            <h3>Latest Submission</h3>
            <p className={styles.summaryValue}>
              {submissions.length > 0
                ? new Date(submissions[0].submitted_at).toLocaleDateString()
                : 'N/A'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
