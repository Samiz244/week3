import pool from '../config/database.js'

const getAllEvents = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM events ORDER BY event_date')
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

export { getAllEvents }
