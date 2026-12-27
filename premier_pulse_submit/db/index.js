const fs = require('fs/promises');
const path = require('path');
const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });


async function initDb() {
  const schema = await fs.readFile(path.join(__dirname, 'schema.sql'), 'utf8');
  await pool.query(schema);

  const { rows } = await pool.query('SELECT COUNT(*)::int AS count FROM clubs');
  if (rows[0].count === 0) {
    const seed = await fs.readFile(path.join(__dirname, 'seed.sql'), 'utf8');
    await pool.query(seed);
    console.log('Sample clubs and players inserted');
  }
}

module.exports = { pool, initDb };
