const pkg = require('../package.json');


const EXTERNAL_URL =
  process.env.EXTERNAL_API_URL ||
  'https://www.thesportsdb.com/api/v1/json/3/search_all_teams.php?l=English%20Premier%20League';

const TEAM = [
  { name: 'Kairat Sungat', group: 'IT-2511' },
];

exports.getInfo = (req, res) => {
  res.status(200).json({
    name: 'Premier Pulse',
    description: pkg.description,
    version: pkg.version,
    database: 'PostgreSQL',
    team: TEAM,
  });
};

exports.getExternal = async (req, res) => {
  try {
    const response = await fetch(EXTERNAL_URL, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`External API answered with status ${response.status}`);

    const data = await response.json();
    if (!Array.isArray(data.teams)) throw new Error('Unexpected response of the external API');

    const teams = data.teams.map((t) => ({
      name: t.strTeam,
      stadium: t.strStadium,
      founded_year: t.intFormedYear ? Number(t.intFormedYear) : null,
      country: t.strCountry,
    }));

    res.status(200).json({
      source: 'TheSportsDB',
      league: 'English Premier League',
      count: teams.length,
      teams,
    });
  } catch (err) {
    console.error('External API error:', err.message);
    res.status(502).json({ error: 'External API is unavailable' });
  }
};
