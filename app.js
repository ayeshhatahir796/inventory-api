const express = require('express');
const { remainingStock } = require('./stock');

const app = express();
app.use(express.json());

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

// Malformed JSON also gets a 400 with a JSON body
app.use((err, req, res, next) => {
  res.status(400).json({ error: 'Invalid JSON' });
});

module.exports = app;
