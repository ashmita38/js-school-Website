const pool = require('../config/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { username, password } = req.body;
  console.log('Login attempt for:', username);
  
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const [rows] = await pool.query('SELECT * FROM admin_users WHERE username = ?', [username]);
    
    if (rows.length === 0) {
      console.log('User not found:', username);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    
    if (!match) {
      console.log('Password mismatch for:', username);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    console.log('Login successful for:', username);
    const token = jwt.sign(
      { id: user.id, username: user.username }, 
      process.env.JWT_SECRET || 'your_jwt_secret_key_here_change_this_in_production', 
      { expiresIn: '8h' }
    );
    
    res.json({ token, message: 'Login successful' });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Upload Photo
exports.uploadPhoto = async (req, res) => {
  const { title, description, category } = req.body;
  const file = req.file;

  if (!title || !description || !category || !file) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const imageUrl = `/uploads/${file.filename}`;
    const [result] = await pool.query(
      'INSERT INTO gallery_photos (title, description, category, image_url) VALUES (?, ?, ?, ?)',
      [title, description, category, imageUrl]
    );
    
    res.json({ success: true, id: result.insertId, message: 'Photo uploaded successfully' });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get All Photos
exports.getPhotos = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM gallery_photos ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error('Get photos error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete Photo
exports.deletePhoto = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query('DELETE FROM gallery_photos WHERE id = ?', [id]);
    res.json({ success: true, message: 'Photo deleted successfully' });
  } catch (err) {
    console.error('Delete photo error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create Notice/Event
exports.createNoticeEvent = async (req, res) => {
  const { title, description, type, date } = req.body;

  if (!title || !description || !type || !date) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO notices_events (title, content, type, date) VALUES (?, ?, ?, ?)',
      [title, description, type, date]
    );
    
    res.json({ success: true, id: result.insertId, message: `${type} created successfully` });
  } catch (err) {
    console.error('Create notice/event error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get All Notices/Events
exports.getNoticesEvents = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM notices_events ORDER BY date DESC');
    res.json(rows);
  } catch (err) {
    console.error('Get notices/events error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete Notice/Event
exports.deleteNoticeEvent = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query('DELETE FROM notices_events WHERE id = ?', [id]);
    res.json({ success: true, message: 'Item deleted successfully' });
  } catch (err) {
    console.error('Delete notice/event error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get Contact Submissions
exports.getContacts = async (req, res) => {
  try {
    console.log('Fetching contact submissions...');
    const [rows] = await pool.query('SELECT * FROM contact_submissions ORDER BY submitted_at DESC');
    console.log(`Found ${rows.length} contact submissions`);
    res.json(rows);
  } catch (err) {
    console.error('Get contacts error:', err);
    res.status(500).json({ message: 'Server error: ' + err.message });
  }
};

// Delete Contact Submission
exports.deleteContact = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query('DELETE FROM contact_submissions WHERE id = ?', [id]);
    res.json({ success: true, message: 'Contact submission deleted successfully' });
  } catch (err) {
    console.error('Delete contact error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
