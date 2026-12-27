const { pool } = require('../db');

exports.getClubs = async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, name, city, stadium, founded_year FROM clubs ORDER BY id'
    );
    res.status(200).json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
