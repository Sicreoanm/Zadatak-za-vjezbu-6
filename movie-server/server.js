const express = require('express');
const moviesRouter = require('./routes/movies.routes');
const actorsRouter = require('./routes/actors.routes');

const app = express();
const PORT = 3000;
const APP_NAME = 'movie-server';

app.use(express.json());

app.use((req, res, next) => {
  const now = new Date();
  const formattedDate = now.toISOString().replace('T', ' ').substring(0, 19);
  console.log(`[${APP_NAME}] [${formattedDate}] ${req.method} ${req.originalUrl}`);
  next();
});

app.use('/movies', moviesRouter);
app.use('/actors', actorsRouter);

app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});