const express = require('express');
const cors = require('cors');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const app = express();
app.use(cors());
app.use(express.json());

function readMenu() {
  return JSON.parse(readFileSync(path.join(__dirname, 'menu.json'), 'utf8'));
}

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/menu', (_req, res) => {
  res.json(readMenu());
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((error, _req, res, _next) => {
  console.error(error.message);
  res.status(500).json({ error: 'Unable to load menu' });
});

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log('FoodGo API: http://localhost:' + port);
    console.log('Menu: http://localhost:' + port + '/menu');
  });
}

module.exports = app;
