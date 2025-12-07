-- Database schema for Vidya Shilpa Academy

CREATE DATABASE IF NOT EXISTS vidya_shilpa_academy;
USE vidya_shilpa_academy;

USE vidya_shilpa_academy;

-- Create admin user (password: admin123)
INSERT INTO admin_users (username, password_hash, email) VALUES
('admin', '$2b$10$rOzC3qGkNNFGJEfQm0XvOuYvHfKp7KxZ.oR9RmhK5XFJYt2bXELW6', 'admin@vidyashilpa.com');

-- Update gallery_photos table structure
DROP TABLE IF EXISTS gallery_photos;
CREATE TABLE gallery_photos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category ENUM('school','event','notice') NOT NULL DEFAULT 'school',
  image_url VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS notices_events (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  type ENUM('notice','event') NOT NULL,
  date DATE NOT NULL,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_submissions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  contact VARCHAR(20) NOT NULL,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS gallery_photos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category ENUM('school','event','notice') NOT NULL DEFAULT 'school',
  image_url VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample data (optional)
INSERT IGNORE INTO admin_users (username, password_hash, email) VALUES
('admin', '$2b$10$abcdefghijklmnopqrstuv', 'admin@vidyashilpa.edu.np');

INSERT INTO gallery_photos (file_name, file_path, caption) VALUES
('school1.jpg', '/school/photos/school1.jpg', 'Annual Day'),
('school2.jpg', '/school/photos/school2.jpg', 'Sports Meet');
