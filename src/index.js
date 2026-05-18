const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();
const { poolPromise } = require('./config/db');
const setupProductionDB = require('./config/setup_db');

const app = express();
const PORT = process.env.PORT || 5000;

// Enterprise Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per window
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: "Too many requests, please try again later." }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use('/auth/', limiter); // Apply to auth (prevent brute force)

// Run DB Setup
setupProductionDB();

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/users', require('./routes/users'));
app.use('/candidates', require('./routes/candidates'));
app.use('/admin', require('./routes/admin'));

// Helper to seed some states if empty
const seedDatabase = async () => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT COUNT(*) as count FROM states');
        if (result.recordset[0].count === 0) {
            console.log('Seeding states...');
            await pool.request().query(`
                INSERT INTO states (id, name, population) VALUES 
                (1, 'Gaza', 2000000),
                (2, 'West Bank', 3000000),
                (3, 'Jerusalem', 1000000)
            `);
        }
    } catch (err) {
        console.warn('Seed failed (maybe schema not ready):', err.message);
    }
};

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    seedDatabase();
});
