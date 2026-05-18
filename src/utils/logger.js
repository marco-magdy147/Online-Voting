const { poolPromise, sql } = require('../config/db');

/**
 * Enterprise-grade Async Logging
 * This function fires the log query without awaiting it in the main flow,
 * preventing audit logs from becoming a bottleneck in the transaction.
 */
const logEvent = async (eventType, userId, details, ipAddress) => {
    try {
        const pool = await poolPromise;
        // Non-blocking execution
        pool.request()
            .input('eventType', sql.VarChar, eventType)
            .input('userId', sql.Int, userId)
            .input('details', sql.Text, details)
            .input('ipAddress', sql.VarChar, ipAddress)
            .query(`
                INSERT INTO system_logs (event_type, user_id, details, ip_address, timestamp)
                VALUES (@eventType, @userId, @details, @ipAddress, GETDATE())
            `).catch(err => console.error('Background Logging Failed:', err.message));
    } catch (err) {
        console.error('Logging Utility Error:', err.message);
    }
};

module.exports = { logEvent };
