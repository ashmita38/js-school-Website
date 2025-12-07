-- Create Admin Users Table and Default Admin
-- Run this file to create the admin_users table

USE vidya_shilpa_academy;

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  email VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user
-- Username: admin
-- Password: admin123
INSERT INTO admin_users (username, password_hash, email) VALUES
('admin', '$2b$10$rOzC3qGkNNFGJEfQm0XvOuYvHfKp7KxZ.oR9RmhK5XFJYt2bXELW6', 'admin@vidyashilpa.com')
ON DUPLICATE KEY UPDATE username=username;

-- Verify the table was created
SELECT * FROM admin_users;
