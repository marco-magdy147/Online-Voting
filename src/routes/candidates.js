const express = require('express');
const router = express.Router();
const { poolPromise, sql } = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

// Get all candidates
router.get('/', authenticateToken, async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM candidates');
        res.json(result.recordset);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get candidate by ID with programs
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const pool = await poolPromise;
        const candidateResult = await pool.request()
            .input('id', sql.Int, req.params.id)
            .query('SELECT * FROM candidates WHERE id = @id');

        if (candidateResult.recordset.length === 0) {
            return res.status(404).json({ message: 'Candidate not found' });
        }

        const programsResult = await pool.request()
            .input('candidate_id', sql.Int, req.params.id)
            .query('SELECT * FROM candidate_programs WHERE candidate_id = @candidate_id');

        const candidate = candidateResult.recordset[0];
        candidate.programs = programsResult.recordset;

        res.json(candidate);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
