const pool = require('./config/database');

async function checkContacts() {
  try {
    console.log('Checking contact_submissions table...');
    const [rows] = await pool.query('SELECT * FROM contact_submissions');
    console.log(`Found ${rows.length} submissions:`);
    console.table(rows);
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

checkContacts();
