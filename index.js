const express = require('express');
const mysql = require('mysql2');
const app = express();
const cors = require('cors');
app.use(cors());
const port = 3000;

app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost', 
    port: 3306,
    user: 'root',
    password: '',      
    database: 'task',
});

db.connect(err => {
    console.log('MySQL connected');
});

app.get('/', (req, res) => {
    res.send('API working');
});

app.get('/addtask', (req, res) => {
    db.query('SELECT * FROM addtask WHERE 1', (err, result) => {
        res.json(result);
    });
});
app.use(express.json());

app.post('/save_addTask', (req, res) => {
  const task = req.body.task;
  if (!task) return res.status(400).send('Task is required');

  const sql = "INSERT INTO addtask (task) VALUES (?)";
  db.query(sql, [task], (err, result) => {
    if (err) {
      console.log('Insert error:', err.message, err.stack);

      res.status(500).send('Failed to insert');
    } else {
      res.status(200).send('Task added');
    }
  });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});