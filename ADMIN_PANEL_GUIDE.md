# Admin Panel Setup Guide

## 🎯 Admin Panel Features

Your admin panel allows you to:
- ✅ Upload and manage gallery photos
- ✅ Create and manage notices & events
- ✅ View contact form submissions
- ✅ Categorize photos (School, Events, Notices)

---

## 📋 Setup Steps

### Step 1: Update Database Schema

Run this SQL to update your tables:

```sql
USE vidya_shilpa_academy;

-- Update gallery_photos table
DROP TABLE IF EXISTS gallery_photos;
CREATE TABLE gallery_photos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category ENUM('school','event','notice') NOT NULL DEFAULT 'school',
  image_url VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Update notices_events table
ALTER TABLE notices_events ADD COLUMN date DATE NOT NULL AFTER type;
```

### Step 2: Create Admin User

Run this SQL to create an admin account:

```sql
USE vidya_shilpa_academy;

-- Create admin user with password: admin123
INSERT INTO admin_users (username, password_hash, email) VALUES
('admin', '$2b$10$YourHashedPasswordHere', 'admin@vidyashilpa.com');
```

**To generate the password hash**, run this in Node.js:

```javascript
const bcrypt = require('bcrypt');
bcrypt.hash('admin123', 10).then(hash => console.log(hash));
```

Or use this pre-hashed password for `admin123`:
```
$2b$10$rOzC3qGkNNFGJEfQm0XvOuYvHfKp7KxZ.oR9RmhK5XFJYt2bXELW6
```

So the INSERT command becomes:
```sql
INSERT INTO admin_users (username, password_hash, email) VALUES
('admin', '$2b$10$rOzC3qGkNNFGJEfQm0XvOuYvHfKp7KxZ.oR9RmhK5XFJYt2bXELW6', 'admin@vidyashilpa.com');
```

---

## 🚀 Access the Admin Panel

### Admin Login
- **URL**: http://localhost:3001/admin
- **Username**: admin
- **Password**: admin123

### Admin Dashboard
- **URL**: http://localhost:3001/admin/dashboard

---

## 📸 Photo Upload

1. Go to "Photo Gallery" tab
2. Fill in:
   - Photo Title
   - Description
   - Category (School/Events/Notices)
   - Upload image file
3. Click "Upload Photo"

**Supported formats**: JPG, PNG, GIF, WebP
**Max file size**: 5MB

---

## 📢 Notices & Events

1. Go to "Notices & Events" tab
2. Select type (Notice or Event)
3. Fill in:
   - Title
   - Description
   - Date
4. Click "Add Item"

---

## 🔒 Security Notes

- Change the default admin password after first login
- Keep your JWT_SECRET secure in `.env` file
- Admin tokens expire after 8 hours
- Only admins can access `/admin/dashboard`

---

## 🐛 Troubleshooting

**Can't login?**
- Check database has admin user
- Verify password hash is correct
- Check backend is running on port 5000

**Photos not uploading?**
- Check `backend/uploads` folder exists
- Verify multer middleware is configured
- Check file size limits (5MB)

**404 errors?**
- Restart backend server
- Check adminRoutes.js is loaded in server.js
- Verify database tables exist

---

## 📁 File Structure

```
frontend/
  app/
    admin/
      page.js                    # Login page
      dashboard/
        page.js                  # Dashboard
  components/
    admin/
      PhotoUpload.js             # Photo management
      NoticeEventManager.js      # Notices/Events management
  styles/
    Admin.module.css             # Login styles
    AdminDashboard.module.css    # Dashboard styles
    PhotoUpload.module.css       # Photo upload styles
    NoticeEventManager.module.css # Notice/Event styles

backend/
  controllers/
    adminController.js           # Admin logic
  routes/
    adminRoutes.js              # Admin routes
  middleware/
    auth.js                     # JWT authentication
    upload.js                   # File upload handling
```

---

## ✨ Features

### Photo Gallery Management
- Upload photos with title & description
- Categorize as School/Events/Notices
- View all uploaded photos in grid
- Delete photos
- Photos automatically saved to `/uploads` folder

### Notices & Events
- Create notices and events
- Set event dates
- View all items sorted by date
- Delete items
- Badge indicators for type

### Contact Submissions
- View all contact form submissions
- Sort by date submitted
- See name, email, and contact number

---

## 🔄 Next Steps

1. ✅ Update database schema
2. ✅ Create admin user
3. ✅ Login to admin panel
4. ✅ Start uploading photos
5. ✅ Create notices/events
6. ✅ Test everything works!

---

Need help? Check the console logs in browser (F12) and backend terminal for error messages.
