'use strict';

const express = require('express');
const promClient = require('prom-client');
const { calculateRemainingStock } = require('./stock');

const app = express();
app.use(express.json());

promClient.collectDefaultMetrics();

app.get('/health', (req, res) => {
  res.json({ status: 'UP', message: 'Inventory API is running' });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', promClient.register.contentType);
  res.send(await promClient.register.metrics());
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body ?? {};
  try {
    const remaining = calculateRemainingStock(quantity, sold);
    res.json({ quantity, sold, remaining });
  } catch (err) {
    if (!(err instanceof RangeError)) throw err;
    res.status(400).json({ error: err.message });
  }
});

// Malformed JSON is rejected by express.json(); answer in JSON instead of HTML.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Internal server error' : 'Invalid request body' });
});

module.exports = app;
