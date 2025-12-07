# Create Contact Submissions Table

## 🗄️ Your database doesn't have the contact_submissions table yet.

Here's how to create it:

---

## 📋 Option 1: Using MySQL Workbench or phpMyAdmin

### Step 1: Open MySQL
- Open **MySQL Workbench** or **phpMyAdmin**
- Connect to your MySQL server

### Step 2: Create Database (if not exists)
```sql
CREATE DATABASE IF NOT EXISTS vidya_shilpa_academy;
USE vidya_shilpa_academy;
```

### Step 3: Create Contact Submissions Table
```sql
CREATE TABLE contact_submissions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  contact VARCHAR(20) NOT NULL,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Step 4: Verify Table Created
```sql
DESCRIBE contact_submissions;
SHOW TABLES;
```

---

## 📋 Option 2: Using MySQL Command Line

### Step 1: Open Command Prompt/Terminal
```bash
mysql -u root -p
```
(Enter your MySQL password when prompted)

### Step 2: Run These Commands
```sql
CREATE DATABASE IF NOT EXISTS vidya_shilpa_academy;
USE vidya_shilpa_academy;

CREATE TABLE contact_submissions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  contact VARCHAR(20) NOT NULL,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DESCRIBE contact_submissions;
EXIT;
```

---

## 📋 Option 3: Run SQL File

I've created a SQL file for you: `database/create_contact_table.sql`

Run it with:
```bash
mysql -u root -p < database/create_contact_table.sql
```

---

## 📋 Option 4: Run Complete Schema

To create ALL tables (including contact_submissions):
```bash
mysql -u root -p < database/schema.sql
```

---

## ✅ After Creating Table

Your `contact_submissions` table will have:
- `id` - Auto-incrementing ID
- `name` - Contact person's name
- `email` - Contact person's email
- `contact` - Phone number
- `submitted_at` - Timestamp of submission

---

## 🔄 Update Your .env File

Make sure your backend has database credentials in `.env` file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=vidya_shilpa_academy
PORT=5000
```

---

## 🎯 Test Your Form

1. ✅ Create the table using any option above
2. ✅ Make sure backend is running (port 5000)
3. ✅ Make sure frontend is running (port 3001)
4. ✅ Go to http://localhost:3001
5. ✅ Scroll to Contact Us section
6. ✅ Fill out the form and submit!

---

## 🐛 Troubleshooting

**If you get "Table doesn't exist" error:**
- Make sure you created the table
- Check database name is correct: `vidya_shilpa_academy`
- Restart backend server after creating table

**If MySQL connection fails:**
- Check your .env file has correct credentials
- Make sure MySQL server is running
- Check port 3306 is not blocked

**To view submitted contacts:**
```sql
USE vidya_shilpa_academy;
SELECT * FROM contact_submissions;
```
