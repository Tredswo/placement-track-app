import express from 'express';
import cors from 'cors';
import routes from './routes.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use('/api/applications', routes);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// Express 5 forwards errors from async handlers to this function.
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ error: err.message });
  }
  if (err.status && err.status < 500) return res.status(err.status).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

export default app;
