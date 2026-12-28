
// Import mysql2 package
const mysql = require('mysql2/promise');

// Import dotenv package
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

// Create MySQL connection pool
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,

    // Allow public key retrieval
    // Use only when required by your MySQL authentication setup
    allowPublicKeyRetrieval: true,

    // Connection pool settings
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0

});

// Export database connection
module.exports = db;
