const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const DB_PATH = path.join(__dirname, "database.db");

// Force-create the file right now
fs.writeFileSync(DB_PATH, "");
console.log("database.db created at:", DB_PATH);

const db = new sqlite3.Database(
    DB_PATH,
    sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
    (err) => {
        if (err) {
            console.error("Error opening database:", err);
            process.exit(1);
        } else {
            console.log("Connected to SQLite database → database.db");
        }
    }
);

// Create table
db.serialize(() => {
    db.run(
        `
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullname TEXT NOT NULL,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `,
        (err) => {
            if (err) console.error("Table creation error:", err);
            else console.log("Users table ready");
        }
    );
});

app.use(cors());
app.use(express.json());
app.use(express.static("."));

// API: Check username (log incoming requests for debug)
app.post("/api/check-username", (req, res) => {
    console.log("Received username check:", req.body.username);
    const { username } = req.body;
    db.get("SELECT 1 FROM users WHERE username = ?", [username], (err, row) => {
        if (err) console.error("DB query error:", err);
        console.log("Username available:", !row);
        res.json({ available: !row });
    });
});

// API: Check email
app.post("/api/check-email", (req, res) => {
    console.log("Received email check:", req.body.email);
    const { email } = req.body;
    db.get("SELECT 1 FROM users WHERE email = ?", [email], (err, row) => {
        if (err) console.error("DB query error:", err);
        console.log("Email available:", !row);
        res.json({ available: !row });
    });
});

// API: Register
app.post("/api/register", (req, res) => {
    console.log("Register attempt:", req.body.username);
    const { fullname, username, email, password } = req.body;
    db.run(
        `INSERT INTO users (fullname, username, email, password) VALUES (?, ?, ?, ?)`,
        [fullname, username, email, password],
        function (err) {
            if (err) {
                console.error("Register error:", err);
                res.json({ success: false, error: err.message });
            } else {
                console.log("User registered ID:", this.lastID);
                res.json({ success: true, id: this.lastID });
            }
        }
    );
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`\nServer running at http://localhost:${PORT}`);
    console.log(`Your portable database: ${DB_PATH}\n`);
});
