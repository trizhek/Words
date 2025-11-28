const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

// Path to the database file
const DB_PATH = path.join(__dirname, 'words.db');

// Connect to the database
const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        console.error("Error opening database " + err.message);
    } else {
        console.log("Connected to the SQLite database.");
    }
});

// SQL statements to create the tables
const CREATE_USERS_TABLE = `
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);`;

const CREATE_WORDS_TABLE = `
CREATE TABLE IF NOT EXISTS words (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    english_word TEXT NOT NULL,
    russian_word TEXT NOT NULL,
    transcription TEXT,
    image_url TEXT,
    audio_url TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);`;

// Sample data to insert
const sampleWords = [
    {
        english_word: 'Apple',
        russian_word: 'Яблоко',
        transcription: '[ˈæpəl]',
        image_url: 'https://via.placeholder.com/150/FF0000/FFFFFF?Text=Apple',
        audio_url: 'https://www.example.com/audio/apple.mp3'
    },
    {
        english_word: 'Book',
        russian_word: 'Книга',
        transcription: '[bʊk]',
        image_url: 'https://via.placeholder.com/150/0000FF/FFFFFF?Text=Book',
        audio_url: 'https://www.example.com/audio/book.mp3'
    },
    {
        english_word: 'Cat',
        russian_word: 'Кошка',
        transcription: '[kæt]',
        image_url: 'https://via.placeholder.com/150/FFFF00/000000?Text=Cat',
        audio_url: 'https://www.example.com/audio/cat.mp3'
    }
];

// Run the CREATE TABLE statements and insert data
db.serialize(() => {
    db.run(CREATE_USERS_TABLE, (err) => {
        if (err) {
            console.error("Error creating users table: ", err.message);
        } else {
            console.log("Users table created or already exists.");
        }
    });

    db.run(CREATE_WORDS_TABLE, (err) => {
        if (err) {
            console.error("Error creating words table: ", err.message);
        } else {
            console.log("Words table created or already exists.");
        }
    });

    const insertSql = `INSERT OR IGNORE INTO words (english_word, russian_word, transcription, image_url, audio_url) VALUES (?, ?, ?, ?, ?)`;
    sampleWords.forEach(word => {
        db.run(insertSql, [word.english_word, word.russian_word, word.transcription, word.image_url, word.audio_url], function(err) {
            if (err) {
                console.error("Error inserting word: ", err.message);
            }
        });
    });
    console.log("Sample data insertion process completed.");

    // Add a pre-existing user
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync('password123', salt);
    const insertUserSql = `INSERT OR IGNORE INTO users (email, password) VALUES (?, ?)`;
    db.run(insertUserSql, ['test@example.com', hashedPassword], function(err) {
        if (err) {
            console.error("Error inserting user: ", err.message);
        }
    });
    console.log("Test user insertion process completed.");
});

// Close the database connection
db.close((err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Database connection closed.');
});
