# Quick Admin Setup

## Create Admin User Table

Run this command in your terminal:

```powershell
mysql -u root -p vidya_shilpa_academy < database/create_admin_user.sql
```

Or run this SQL directly in MySQL Workbench:

```sql
USE vidya_shilpa_academy;

CREATE TABLE IF NOT EXISTS admin_users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  email VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO admin_users (username, password_hash, email) VALUES
('admin', '$2b$10$rOzC3qGkNNFGJEfQm0XvOuYvHfKp7KxZ.oR9RmhK5XFJYt2bXELW6', 'admin@vidyashilpa.com')
ON DUPLICATE KEY UPDATE username=username;

SELECT * FROM admin_users;
```

## Login Credentials

- **URL**: http://localhost:3001/admin
- **Username**: admin
- **Password**: admin123

Done! ✅
