const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', 
  database: 'bussiness'
});

db.connect(err => {
  if (err) {
    console.error('DB connection error:', err);
    return;
  }
  console.log('Connected to MySQL server');
});

// REGISTER
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;

  // if (!name || !email || !password || !phone) {
  //   return res.json({ status: 'error', message: 'All fields required' });
  // }

  const sql = 'INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?)';
  db.query(sql, [name, email, password], (err, result) => {
    if (err) return res.json({ status: 'error', message: err.message });
    res.json({ status: 'success', message: 'User registered' });
  });
});

// LOGIN
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({ status: 'error', message: 'Provide credentials' });
  }

  const sql = 'SELECT * FROM users WHERE email = ? AND password = ? LIMIT 1';
  db.query(sql, [email, password,], (err, results) => {
    if (err) return res.json({ status: 'error', message: err.message });

    if (results.length > 0) {
      return res.json({ status: 'success', message: 'Logged in', user: results[0] });
    } else {
      return res.json({ status: 'error', message: 'Invalid credentials' });
    }
  });
});

// GET USERS
app.get('/api/users', (req, res) => {
  db.query('SELECT id, name, email, phone FROM users', (err, rows) => {
    if (err) return res.json({ status: 'error', message: err.message });
    res.json({ status: 'success', users: rows });
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
