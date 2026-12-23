'use strict';

const app = require('./app');

const PORT = 3000;

const server = app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Inventory API listening on port ${PORT}`);
});

// Let "docker stop" end the process cleanly.
process.on('SIGTERM', () => server.close(() => process.exit(0)));
