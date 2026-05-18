const express = require('express');
const router = express.Router();
const { poolPromise, sql } = require('../config/db');
const { authenticateToken } = require('../middleware/auth');
const { logEvent } = require('../utils/logger');

// Get current user
router.get('/me', authenticateToken, async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('id', sql.Int, req.user.id)
            .query(`
                SELECT u.*, s.name as state_name 
                FROM users u 
                LEFT JOIN states s ON u.state_id = s.id 
                WHERE u.id = @id
            `);
        
        const user = result.recordset[0];
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        delete user.password_hash;
        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Cast vote
router.post('/vote', authenticateToken, async (req, res) => {
    const { candidate_id } = req.body;
    const user_id = req.user.id;

    try {
        const pool = await poolPromise;

        // Transaction for critical logic
        const transaction = new sql.Transaction(pool);
        await transaction.begin();

        try {
            // 1. Check if user has already voted
            // We use a high isolation level to prevent any race conditions during the check
            const userCheck = await transaction.request()
                .input('id', sql.Int, user_id)
                .query('SELECT has_voted FROM users WITH (SERIALIZABLE) WHERE id = @id');

            if (!userCheck.recordset.length) {
                await transaction.rollback();
                return res.status(404).json({ message: 'User record not found' });
            }

            if (userCheck.recordset[0].has_voted) {
                await transaction.rollback();
                return res.status(400).json({ message: 'You have already voted' });
            }

            // 2. Insert into votes table using SEQUENCE (Atomic & Race-Condition Safe)
            await transaction.request()
                .input('user_id', sql.Int, user_id)
                .input('candidate_id', sql.Int, candidate_id)
                .query(`
                    INSERT INTO votes (id, user_id, candidate_id, timestamp)
                    VALUES (NEXT VALUE FOR VoteSeq, @user_id, @candidate_id, GETDATE())
                `);

            // 3. Update users.has_voted = 1 and vote_time
            await transaction.request()
                .input('id', sql.Int, user_id)
                .query(`
                    UPDATE users 
                    SET has_voted = 1, vote_time = GETDATE() 
                    WHERE id = @id
                `);

            await transaction.commit();
            
            // Async Logging (Fire and Forget - Enterprise Pattern)
            logEvent('VOTE_CAST', user_id, `Voted for candidate ${candidate_id}`, ip);

            res.json({ message: 'Vote cast successfully' });
        } catch (err) {
            await transaction.rollback();
            throw err;
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error or duplicate vote detected by constraint' });
    }
});

module.exports = router;
