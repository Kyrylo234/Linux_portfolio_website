const express = require('express');
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const app = express();
const port = Number(process.env.PORT || 3002);
const host = process.env.HOST || '127.0.0.1';
const databasePath = path.resolve(process.env.SCORES_DB_PATH || path.join(__dirname, 'data', 'highscores.db'));
const buildDirectory = path.join(__dirname, '..', 'build');

fs.mkdirSync(path.dirname(databasePath), { recursive: true });
const database = new DatabaseSync(databasePath);
database.exec(`
  CREATE TABLE IF NOT EXISTS scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    score INTEGER NOT NULL
  )
`);

const topScores = database.prepare('SELECT username, score FROM scores ORDER BY score DESC LIMIT 10');
const insertScore = database.prepare('INSERT INTO scores (username, score) VALUES (?, ?)');

app.get('/scores', (_request, response) => {
  response.json(topScores.all());
});

app.post('/scores', express.json(), (request, response) => {
  const { username, score } = request.body || {};
  if (typeof username !== 'string' || !username.trim() || !Number.isFinite(score)) {
    return response.status(400).json({ error: 'Invalid request' });
  }

  const { lastInsertRowid } = insertScore.run(username, score);
  return response.json({ id: lastInsertRowid, username, score });
});

app.use('/scores', (_request, response) => {
  response.status(405).json({ error: 'Method not allowed' });
});

app.use(express.static(buildDirectory));
app.get(['/', '/aboutme', '/projects', '/cv'], (_request, response, next) => {
  response.sendFile(path.join(buildDirectory, 'index.html'), (error) => {
    if (error) next(error);
  });
});

app.use((error, _request, response, next) => {
  if (response.headersSent) return next(error);

  if (error.status && error.status < 500) {
    return response.status(error.status).json({ error: 'Invalid request' });
  }

  console.error(error);
  return response.status(500).json({ error: 'Internal server error' });
});

const server = app.listen(port, host, () => {
  console.log(`Portfolio server listening at http://${host}:${port}`);
});

function shutdown() {
  server.close(() => database.close());
}

process.once('SIGTERM', shutdown);
process.once('SIGINT', shutdown);
