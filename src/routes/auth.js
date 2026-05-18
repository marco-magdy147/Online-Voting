const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { poolPromise, sql } = require('../config/db');

// Register
router.post('/register', async (req, res) => {
    const { full_name, voter_id, age, gender, state_id, password } = req.body;
    
    try {
        const pool = await poolPromise;
        
        // Ensure columns exist (additive change)
        await pool.request().query(`
            IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('users') AND name = 'password_hash')
            ALTER TABLE users ADD password_hash VARCHAR(255);
            IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('users') AND name = 'is_admin')
            ALTER TABLE users ADD is_admin BIT DEFAULT 0;
        `);

        // Check if user exists
        const userCheck = await pool.request()
            .input('voter_id', sql.VarChar, voter_id)
            .query('SELECT * FROM users WHERE voter_id = @voter_id');

        if (userCheck.recordset.length > 0) {
            return res.status(400).json({ message: 'Voter ID already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.request()
            .input('full_name', sql.VarChar, full_name)
            .input('voter_id', sql.VarChar, voter_id)
            .input('age', sql.Int, age)
            .input('gender', sql.VarChar, gender)
            .input('state_id', sql.Int, state_id)
            .input('password_hash', sql.VarChar, hashedPassword)
            .query(`
                INSERT INTO users (id, full_name, voter_id, age, gender, state_id, password_hash, has_voted)
                VALUES (NEXT VALUE FOR UserSeq, @full_name, @voter_id, @age, @gender, @state_id, @password_hash, 0)
            `);

        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { voter_id, password } = req.body;

    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('voter_id', sql.VarChar, voter_id)
            .query('SELECT * FROM users WHERE voter_id = @voter_id');

        const user = result.recordset[0];
        if (!user || !user.password_hash) {
            return res.status(400).json({ message: 'Invalid Voter ID or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid Voter ID or password' });
        }

        const token = jwt.sign(
            { id: user.id, voter_id: user.voter_id, is_admin: user.is_admin },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.json({
            token,
            user: {
                id: user.id,
                full_name: user.full_name,
                voter_id: user.voter_id,
                has_voted: user.has_voted,
                is_admin: user.is_admin
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;  