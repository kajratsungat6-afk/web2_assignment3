require('dotenv').config({ quiet: true }); 

const express = require('express');
const path = require('path');

const { initDb } = require('./db');
const logger = require('./middleware/logger');
const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');
const searchRoutes = require('./routes/searchRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);                                              
app.use(express.static(path.join(__dirname, 'public')));     
app.use(express.urlencoded({ extended: true }));             
app.use(express.json());                                      

app.use('/', pageRoutes);
app.use('/', contactRoutes);
app.use('/', searchRoutes);
app.use('/api', apiRoutes);


app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API route not found' });
});
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body' });
  }

  console.error(err);
  if (req.path.startsWith('/api')) {
    return res.status(500).json({ error: 'Internal server error' });
  }
  res.status(500).send('500 - Internal Server Error');
});

async function start() {
  if (!process.env.DATABASE_URL) {
    console.warn('DATABASE_URL is not set. Copy .env.example to .env and fill it in.');
  }

  try {
    await initDb();
    console.log('Database is ready');
  } catch (err) {
    console.error('Database initialisation failed:', err.message);
    console.error('The pages still work, but API routes that use the database will return 500.');
  }

  app.listen(PORT, () => {
    console.log(`Premier Pulse is running at http://localhost:${PORT}`);
  });
}

start();
