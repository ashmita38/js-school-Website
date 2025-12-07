const pool = require('../config/database');

exports.getPhotos = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM gallery_photos ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error('Get photos error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getNotices = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const type = req.query.type; // notice or event
  const search = req.query.search || '';
  const offset = (page - 1) * limit;

  try {
    let where = 'WHERE 1=1';
    const params = [];
    if (type && (type === 'notice' || type === 'event')) {
      where += ' AND type = ?';
      params.push(type);
    }
    if (search) {
      where += ' AND (title LIKE ? OR content LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    const [rows] = await pool.query(
      `SELECT SQL_CALC_FOUND_ROWS * FROM notices_events ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );
    const [[{ 'FOUND_ROWS()': total }]] = await pool.query('SELECT FOUND_ROWS()');

    res.json({ data: rows, page, total, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getNoticeById = async (req, res) => {
  const id = req.params.id;
  try {
    const [rows] = await pool.query('SELECT * FROM notices_events WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.submitContact = async (req, res) => {
  const { name, email, contact } = req.body;
  if (!name || !email || !contact) {
    return res.status(400).json({ error: 'Name, email, and contact number are required' });
  }
  try {
    await pool.query('INSERT INTO contact_submissions (name, email, contact) VALUES (?, ?, ?)',
      [name, email, contact]);
    res.json({ success: true, message: 'Contact submitted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};
