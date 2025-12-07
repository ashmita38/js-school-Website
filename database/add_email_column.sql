-- Add email column to existing contact_submissions table
-- Run this SQL command in your MySQL database

USE vidya_shilpa_academy;

-- Add email column if it doesn't exist
ALTER TABLE contact_submissions 
ADD COLUMN IF NOT EXISTS email VARCHAR(100) NOT NULL AFTER name;

-- If the above doesn't work (older MySQL versions), use this:
-- ALTER TABLE contact_submissions ADD COLUMN email VARCHAR(100) NOT NULL AFTER name;

-- Verify the table structure
DESCRIBE contact_submissions;
