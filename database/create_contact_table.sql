-- Create contact_submissions table
-- Run this SQL command in your MySQL database

USE vidya_shilpa_academy;

-- Create the contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  contact VARCHAR(20) NOT NULL,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Verify the table was created
DESCRIBE contact_submissions;

-- Show all tables in the database
SHOW TABLES;
