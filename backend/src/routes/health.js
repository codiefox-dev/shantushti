import { Router } from 'express';
import { isDbConnected, isMemoryFallback } from '../config/db.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Lunar Shades x Shantushti Eye Centre API',
    database: isDbConnected() ? 'mongodb' : isMemoryFallback() ? 'memory-fallback' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

export default router;
