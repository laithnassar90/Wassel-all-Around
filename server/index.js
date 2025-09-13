require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());
app.use(morgan('dev'));

// Simple API
app.get(process.env.API_PREFIX + '/health', (req, res) => {
  res.json({ status: 'ok', service: 'wassel-server' });
});

// Example route
app.get(process.env.API_PREFIX + '/ping', (req, res) => {
  res.json({ pong: true, time: Date.now() });
});

// Serve static (if built client) - optional
app.use('/', express.static(path.join(__dirname, '..', 'client', 'dist')));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Wassel server listening on port ${PORT}`);
});
