import pool from '../config/database.js'

const getAllLocations = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM locations ORDER BY id')
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

const getLocationById = async (req, res) => {
    try {
        const { id } = req.params
        const result = await pool.query('SELECT * FROM locations WHERE id = $1', [id])
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Location not found' })
        }
        res.json(result.rows[0])
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

const getEventsByLocationId = async (req, res) => {
    try {
        const { id } = req.params
        const result = await pool.query(
            'SELECT * FROM events WHERE location_id = $1 ORDER BY event_date',
            [id]
        )
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

export { getAllLocations, getLocationById, getEventsByLocationId }
