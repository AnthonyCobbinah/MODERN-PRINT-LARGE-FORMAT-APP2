const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

const db = new sqlite3.Database('./modern_print.sqlite');
db.run(`CREATE TABLE IF NOT EXISTS logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customerName TEXT, customerPhone TEXT, material TEXT,
    width REAL, height REAL, sqftPrice REAL, 
    quantity INTEGER, unitPrice REAL, price REAL, date TEXT
)`);

app.use(cors());
app.use(express.json());
const publicPath = path.join(__dirname, 'public');
app.use(express.static(publicPath));

app.post('/api/sync', (req, res) => {
    const logs = req.body;
    const stmt = db.prepare(`INSERT INTO logs (customerName, customerPhone, material, width, height, sqftPrice, quantity, unitPrice, price, date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    logs.forEach(log => stmt.run(log.customerName, log.customerPhone, log.material, log.width, log.height, log.sqftPrice, log.quantity, log.unitPrice, log.price, log.date));
    stmt.finalize();
    res.json({ success: true });
});

app.get('*', (req, res) => res.sendFile(path.join(publicPath, 'index.html')));
app.listen(PORT, () => console.log(`Modern Print Server Running`));