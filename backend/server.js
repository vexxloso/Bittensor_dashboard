import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import fetch from 'node-fetch';
import subnetsRouter from './routes/subnets.js';

const app = express();
const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bittensor-dashboard';

app.use(cors());
app.use(express.json());
app.use('/api/subnets', subnetsRouter);

app.get('/api/price', async (req, res) => {
  try {
    const r = await fetch('https://taostats.io/api/price/price');
    const json = await r.json();
    res.json(json);
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
});

app.get('/health', (req, res) => res.json({ ok: true }));

async function start() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB connected');
  } catch (e) {
    console.error('MongoDB connection error:', e.message);
  }
  app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
}

start();
