const { pool } = require('../db');

const POSITIONS = ['GK', 'DF', 'MF', 'FW'];
const MAX_INT = 2147483647; 


const PLAYER_WITH_CLUB = `
  SELECT p.id, p.name, p.position, p.shirt_number, p.nationality, p.club_id, c.name AS club_name
  FROM players p
  JOIN clubs c ON c.id = p.club_id`;

function parseId(value) {
  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return id <= MAX_INT ? id : null;
}

function toInt(value) {
  if (typeof value === 'number' && Number.isInteger(value)) return value;
  if (typeof value === 'string' && /^-?\d+$/.test(value.trim())) return Number(value.trim());
  return null;
}

function validatePlayer(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'JSON body is required' };
  }

  const required = ['name', 'position', 'shirt_number', 'nationality', 'club_id'];
  const missing = required.filter((f) => body[f] === undefined || body[f] === null || body[f] === '');
  if (missing.length > 0) {
    return { error: `Missing fields: ${missing.join(', ')}` };
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  if (!name || name.length > 100) return { error: 'name must be a non-empty string up to 100 characters' };

  const position = typeof body.position === 'string' ? body.position.trim().toUpperCase() : '';
  if (!POSITIONS.includes(position)) return { error: `position must be one of: ${POSITIONS.join(', ')}` };

  const shirtNumber = toInt(body.shirt_number);
  if (shirtNumber === null || shirtNumber < 1 || shirtNumber > 99) {
    return { error: 'shirt_number must be an integer from 1 to 99' };
  }

  const nationality = typeof body.nationality === 'string' ? body.nationality.trim() : '';
  if (!nationality || nationality.length > 60) {
    return { error: 'nationality must be a non-empty string up to 60 characters' };
  }

  const clubId = toInt(body.club_id);
  if (clubId === null || clubId < 1 || clubId > MAX_INT) return { error: 'club_id must be a positive integer' };

  return { data: { name, position, shirtNumber, nationality, clubId } };
}

function handleDbError(err, res) {
  if (err.code === '23503') {
    return res.status(400).json({ error: 'Club with this club_id does not exist' });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
}

exports.getPlayers = async (req, res) => {
  try {
    const { rows } = await pool.query(`${PLAYER_WITH_CLUB} ORDER BY p.id`);
    res.status(200).json(rows);
  } catch (err) {
    handleDbError(err, res);
  }
};

exports.getPlayerById = async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ error: 'Invalid id' });

  try {
    const { rows } = await pool.query(`${PLAYER_WITH_CLUB} WHERE p.id = $1`, [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Player not found' });
    res.status(200).json(rows[0]);
  } catch (err) {
    handleDbError(err, res);
  }
};

exports.createPlayer = async (req, res) => {
  const { error, data } = validatePlayer(req.body);
  if (error) return res.status(400).json({ error });

  try {
    const { rows } = await pool.query(
      `WITH inserted AS (
         INSERT INTO players (name, position, shirt_number, nationality, club_id)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *
       )
       SELECT i.id, i.name, i.position, i.shirt_number, i.nationality, i.club_id, c.name AS club_name
       FROM inserted i
       JOIN clubs c ON c.id = i.club_id`,
      [data.name, data.position, data.shirtNumber, data.nationality, data.clubId]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    handleDbError(err, res);
  }
};

exports.updatePlayer = async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ error: 'Invalid id' });

  const { error, data } = validatePlayer(req.body);
  if (error) return res.status(400).json({ error });

  try {
    const { rows } = await pool.query(
      `WITH updated AS (
         UPDATE players
         SET name = $1, position = $2, shirt_number = $3, nationality = $4, club_id = $5
         WHERE id = $6
         RETURNING *
       )
       SELECT u.id, u.name, u.position, u.shirt_number, u.nationality, u.club_id, c.name AS club_name
       FROM updated u
       JOIN clubs c ON c.id = u.club_id`,
      [data.name, data.position, data.shirtNumber, data.nationality, data.clubId, id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Player not found' });
    res.status(200).json(rows[0]);
  } catch (err) {
    handleDbError(err, res);
  }
};

exports.deletePlayer = async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ error: 'Invalid id' });

  try {
    const { rows } = await pool.query('DELETE FROM players WHERE id = $1 RETURNING *', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Player not found' });
    res.status(200).json({ message: 'Player deleted', player: rows[0] });
  } catch (err) {
    handleDbError(err, res);
  }
};
