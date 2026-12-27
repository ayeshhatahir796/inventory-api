const express = require('express');
const client = require('prom-client');
const { remainingStock } = require('./stock');

const app = express();
app.use(express.json());
client.collectDefaultMetrics();

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Inventory API is running' });
});

app.post('/stock', (req, res) => {
  try {
    const { quantity, sold } = req.body || {};
    res.json({ remaining: remainingStock(quantity, sold) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

// Malformed JSON also gets a 400
app.use((err, req, res, next) => {
  res.status(400).json({ error: 'Invalid JSON' });
});

module.exports = app;