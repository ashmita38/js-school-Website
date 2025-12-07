// Test database connection and contact submissions
require('dotenv').config();
const mysql = require('mysql2/promise');

async function testContactSubmissions() {
  try {
    console.log('Connecting to database...');
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'vidya_shilpa_academy'
    });

    console.log('✅ Connected to database\n');

    // Check if table exists
    console.log('Checking if contact_submissions table exists...');
    const [tables] = await connection.execute(
      "SHOW TABLES LIKE 'contact_submissions'"
    );
    
    if (tables.length === 0) {
      console.log('❌ Table contact_submissions does not exist!');
      console.log('\nCreating table...');
      await connection.execute(`
        CREATE TABLE contact_submissions (
          id INT PRIMARY KEY AUTO_INCREMENT,
          name VARCHAR(100) NOT NULL,
          email VARCHAR(100) NOT NULL,
          contact VARCHAR(20) NOT NULL,
          submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      console.log('✅ Table created successfully');
    } else {
      console.log('✅ Table exists');
    }

    // Check table structure
    console.log('\nTable structure:');
    const [columns] = await connection.execute(
      "DESCRIBE contact_submissions"
    );
    console.table(columns);

    // Count rows
    console.log('\nChecking data...');
    const [countResult] = await connection.execute(
      'SELECT COUNT(*) as count FROM contact_submissions'
    );
    console.log(`Total submissions: ${countResult[0].count}`);

    // Get all submissions
    if (countResult[0].count > 0) {
      console.log('\nAll submissions:');
      const [rows] = await connection.execute(
        'SELECT * FROM contact_submissions ORDER BY submitted_at DESC'
      );
      console.table(rows);
    } else {
      console.log('No submissions found in database.');
      console.log('\nTo test, submit a contact form on your website at:');
      console.log('http://localhost:3001/#contact');
    }

    await connection.end();
    console.log('\n✅ Test completed');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

testContactSubmissions();
