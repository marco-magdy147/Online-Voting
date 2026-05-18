const { poolPromise, sql } = require('./db');

const setupProductionDB = async () => {
    try {
        const pool = await poolPromise;
        console.log('Running Production Grade DB Setup...');

        // 1. Create Sequences for ID generation (Better than MAX+1 for concurrency)
        await pool.request().query(`
            IF NOT EXISTS (SELECT * FROM sys.sequences WHERE name = 'UserSeq')
            CREATE SEQUENCE UserSeq START WITH 100 INCREMENT BY 1;

            IF NOT EXISTS (SELECT * FROM sys.sequences WHERE name = 'VoteSeq')
            CREATE SEQUENCE VoteSeq START WITH 1 INCREMENT BY 1;

            IF NOT EXISTS (SELECT * FROM sys.sequences WHERE name = 'CandidateSeq')
            CREATE SEQUENCE CandidateSeq START WITH 10 INCREMENT BY 1;
        `);

        // 2. Add System Logs table for Audit Trail
        await pool.request().query(`
            IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'system_logs')
            CREATE TABLE system_logs (
                id INT PRIMARY KEY IDENTITY(1,1),
                event_type VARCHAR(50),
                user_id INT,
                details TEXT,
                ip_address VARCHAR(50),
                timestamp DATETIME DEFAULT GETDATE()
            );
        `);

        // 3. Ensure Auth Columns exist
        await pool.request().query(`
            IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('users') AND name = 'password_hash')
            ALTER TABLE users ADD password_hash VARCHAR(255);
            
            IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('users') AND name = 'is_admin')
            ALTER TABLE users ADD is_admin BIT DEFAULT 0;
        `);

        // 4. Performance Indexes
        await pool.request().query(`
            IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'idx_users_voterid')
            CREATE INDEX idx_users_voterid ON users(voter_id);

            IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'idx_votes_userid')
            CREATE INDEX idx_votes_userid ON votes(user_id);

            IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'idx_votes_candidateid')
            CREATE INDEX idx_votes_candidateid ON votes(candidate_id);
        `);

        console.log('Database Schema Upgraded Successfully.');
    } catch (err) {
        console.error('Database Upgrade Failed:', err.message);
    }
};

module.exports = setupProductionDB;
