import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import connectDB from './db.js';
import authRoutes from './routes/authRoutes.js';
import symbolRoutes from './routes/symbolRoutes.js';
import electionRoutes from './routes/electionRoutes.js';

console.log('[ GATEWAY ]: Security handshake initiated. URI Status:', process.env.MONGO_URI ? 'AUTHENTICATED' : 'NOT_FOUND');

const app = express();
const port = process.env.PORT || 5000;
import fs from 'fs';
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
  console.log('[ GATEWAY ]: Institutional uploads directory initialized.');
}
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));
connectDB();
app.use('/api/auth', authRoutes);
app.use('/api/symbols', symbolRoutes);
app.use('/api/elections', electionRoutes);

app.get('/', (req, res) => {
    res.send('Sovereign Voting API: ONLINE');
});

app.listen(port, () => {
    console.log(`[ GATEWAY ]: Institutional sync active on port ${port}`);
});