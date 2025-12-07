// Generate Admin User Password Hash
// Run this file: node generate-admin.js

const bcrypt = require('bcrypt');
const mysql = require('mysql2/promise');

async function createAdmin() {
  try {
    // Generate password hash for 'admin123'
    const password = 'admin123';
    const hash = await bcrypt.hash(password, 10);
    
    console.log('Generated password hash:', hash);
    console.log('\n✅ Creating admin user in database...\n');

    // Connect to database
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'vidya_shilpa_academy'
    });

    // Create admin_users table if not exists
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        username VARCHAR(50) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        email VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Delete existing admin user if exists
    await connection.execute('DELETE FROM admin_users WHERE username = ?', ['admin']);

    // Insert new admin user
    const [result] = await connection.execute(
      'INSERT INTO admin_users (username, password_hash, email) VALUES (?, ?, ?)',
      ['admin', hash, 'admin@vidyashilpa.com']
    );

    console.log('✅ Admin user created successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Login Credentials:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('URL:      http://localhost:3001/admin');
    console.log('Username: admin');
    console.log('Password: admin123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Verify the user was created
    const [rows] = await connection.execute('SELECT id, username, email, created_at FROM admin_users WHERE username = ?', ['admin']);
    console.log('Verified admin user in database:', rows[0]);

    await connection.end();
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

createAdmin();
