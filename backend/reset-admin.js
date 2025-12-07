const pool = require('./config/database');
const bcrypt = require('bcrypt');

async function resetAdmin() {
  try {
    console.log('Resetting admin user...');
    
    // Hash for 'admin123'
    const passwordHash = '$2b$10$rOzC3qGkNNFGJEfQm0XvOuYvHfKp7KxZ.oR9RmhK5XFJYt2bXELW6';
    
    // Check if admin exists
    const [rows] = await pool.query('SELECT * FROM admin_users WHERE username = ?', ['admin']);
    
    if (rows.length > 0) {
      console.log('Updating existing admin user...');
      await pool.query('UPDATE admin_users SET password_hash = ? WHERE username = ?', [passwordHash, 'admin']);
    } else {
      console.log('Creating new admin user...');
      await pool.query('INSERT INTO admin_users (username, password_hash, email) VALUES (?, ?, ?)', 
        ['admin', passwordHash, 'admin@vidyashilpa.com']);
    }
    
    console.log('Admin user reset successfully.');
    console.log('Username: admin');
    console.log('Password: admin123');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

resetAdmin();
