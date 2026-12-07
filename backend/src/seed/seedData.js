import 'dotenv/config';
import { connectDB } from '../config/db.js';
import { ensureSeedData } from './ensureSeedData.js';

const runSeed = async () => {
  await connectDB();
  await ensureSeedData({ forceProducts: true });
  process.exit(0);
};

runSeed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
