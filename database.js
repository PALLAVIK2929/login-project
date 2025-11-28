const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');

// Create or connect to SQLite database
const db = new sqlite3.Database('./users.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database.');
        initializeDatabase();
    }
});

function initializeDatabase() {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating table:', err.message);
        } else {
            console.log('Users table ready');
            // Create a default admin user
            createDefaultUser();
        }
    });
}

function createDefaultUser() {
    const defaultPassword = bcrypt.hashSync('admin123', 10);
    db.run(`INSERT OR IGNORE INTO users (username, email, password) 
            VALUES (?, ?, ?)`, 
            ['admin', 'admin@example.com', defaultPassword], 
            function(err) {
        if (err) {
            console.error('Error creating default user:', err.message);
        } else if (this.changes > 0) {
            console.log('Default admin user created');
        }
    });
}

module.exports = db;