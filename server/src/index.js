import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';

import { config } from './config/env.js';
import api from './routes/index.js';
import { primeMemoryStore } from './services/bootstrapMemory.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors({ origin: config.clientOrigin === '*' ? true : config.clientOrigin, credentials: false }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

app.get('/', (_req, res) => {
  res.json({ name: 'AI Practice Platform', status: 'ok' });
});

app.use('/api', api);

// Serve client in production if built
const clientDist = path.resolve(__dirname, '../../client/dist');
app.use(express.static(clientDist));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(clientDist, 'index.html'));
});

async function start() {
  primeMemoryStore();
  if (config.mongodbUri) {
    try {
      mongoose.set('strictQuery', true);
      await mongoose.connect(config.mongodbUri);
      console.log('[server] Connected to MongoDB');
    } catch (err) {
      console.warn('[server] MongoDB connection failed, continuing without DB:', err.message);
    }
  } else {
    console.warn('[server] No MONGODB_URI provided. Running with in-memory store.');
  }

  app.listen(config.port, () => {
    console.log(`[server] Listening on http://localhost:${config.port}`);
  });
}

start();
