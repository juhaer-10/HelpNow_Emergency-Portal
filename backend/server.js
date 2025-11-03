// ===== Imports =====
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// ===== Middleware =====
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ===== MySQL Connection =====
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',        // Default XAMPP user
  password: '',        // Default XAMPP password (empty)
  database: 'helpnow_db'
});

db.connect(err => {
  if (err) {
    console.error('❌ MySQL connection error:', err);
  } else {
    console.log('✅ Connected to MySQL database');
  }
});

// ===== ROUTES =====

// Get all feedback
app.get('/feedback', (req, res) => {
  db.query('SELECT id, name, message, time FROM feedback ORDER BY time DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Add new feedback
app.post('/feedback', (req, res) => {
  const { name, message } = req.body;
  if (!message) return res.status(400).json({ error: 'Message is required' });

  const sql = 'INSERT INTO feedback (name, message, time) VALUES (?, ?, NOW())';
  db.query(sql, [name || 'Anonymous', message], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, id: result.insertId });
  });
});

// --- 2️⃣ Post new feedback ---
app.post('/feedback', (req, res) => {
  const { name, department, course, feedback } = req.body;
  if (!feedback) return res.status(400).json({ error: 'Feedback message is required' });

  const query = `
    INSERT INTO feedback (name, department, course, feedback, time)
    VALUES (?, ?, ?, ?, NOW())
  `;

  db.query(query, [name || 'Anonymous', department || '-', course || '-', feedback], (err, result) => {
    if (err) {
      console.error('Error saving feedback:', err);
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true, id: result.insertId });
  });
});

// --- 3️⃣ Get all emergency contacts ---
app.get('/contacts', (req, res) => {
  db.query('SELECT * FROM contacts', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// --- 4️⃣ Get all safety tips ---
app.get('/safetytips', (req, res) => {
  db.query('SELECT * FROM safety_tips', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});


// --- 5️⃣ Get hospitals (optional) ---
app.get('/hospitals', (req, res) => {
  db.query('SELECT * FROM hospitals', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// ===== Start Server =====
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});



// CONTACTS
app.get('/api/contacts', (req, res) => {
  const sql = 'SELECT * FROM contacts';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// SAFETY TIPS
app.get('/api/safety_tips', (req, res) => {
  const sql = 'SELECT * FROM safety_tips';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// HOSPITALS
app.get('/api/hospitals', (req, res) => {
  const sql = 'SELECT * FROM hospitals';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});
