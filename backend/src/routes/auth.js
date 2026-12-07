import { Router } from 'express';
import jwt from 'jsonwebtoken';
import AdminUser from '../models/AdminUser.js';
import { isDbConnected, isMemoryFallback } from '../config/db.js';
import { requireAdminAuth } from '../middleware/auth.js';

const router = Router();

router.post('/login', async (req, res, next) => {
  try {
    const { username, email, password } = req.body || {};
    const identifier = String(username || email || '')
      .toLowerCase()
      .trim();

    if (!identifier || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res.status(503).json({
        error: 'JWT_SECRET is not configured on the server',
      });
    }

    if (isDbConnected()) {
      const user = await AdminUser.findOne({
        $or: [{ username: identifier }, { email: identifier }],
      }).select('+passwordHash');

      if (!user) {
        const totalAdmins = await AdminUser.countDocuments();
        if (totalAdmins === 0) {
          return res.status(503).json({
            error:
              'No admin account is seeded in the database yet. Set ADMIN_SEED_USERNAME and ADMIN_SEED_PASSWORD on the server and redeploy.',
          });
        }
        return res.status(401).json({ error: 'Invalid username or password' });
      }

      const valid = await user.comparePassword(String(password));
      if (!valid) {
        return res.status(401).json({ error: 'Invalid username or password' });
      }

      const token = jwt.sign(
        {
          sub: user._id.toString(),
          username: user.username,
          email: user.email || '',
          name: user.name,
          role: user.role,
        },
        secret,
        { expiresIn: '12h' }
      );

      return res.json({
        token,
        user: {
          id: user._id,
          name: user.name,
          username: user.username,
          email: user.email || '',
          role: user.role,
        },
      });
    }

    if (isMemoryFallback()) {
      const envUsername = (process.env.ADMIN_SEED_USERNAME || '').toLowerCase().trim();
      const envEmail = (process.env.ADMIN_SEED_EMAIL || '').toLowerCase().trim();
      const envPassword = process.env.ADMIN_SEED_PASSWORD || '';

      if (!envPassword || (!envUsername && !envEmail)) {
        return res.status(503).json({
          error: 'Admin credentials are not configured on the server',
        });
      }

      const identifierMatches =
        (envUsername && identifier === envUsername) || (envEmail && identifier === envEmail);
      if (!identifierMatches || String(password) !== envPassword) {
        return res.status(401).json({ error: 'Invalid username or password' });
      }

      const token = jwt.sign(
        {
          sub: 'env-admin',
          username: envUsername || envEmail,
          email: envEmail,
          name: process.env.ADMIN_SEED_NAME || 'Clinic Administrator',
          role: 'admin',
        },
        secret,
        { expiresIn: '12h' }
      );

      return res.json({
        token,
        user: {
          id: 'env-admin',
          name: process.env.ADMIN_SEED_NAME || 'Clinic Administrator',
          username: envUsername || envEmail,
          email: envEmail,
          role: 'admin',
        },
      });
    }

    return res.status(503).json({ error: 'Authentication service unavailable' });
  } catch (err) {
    return next(err);
  }
});

router.get('/me', requireAdminAuth, (req, res) => {
  res.json({ user: req.admin });
});

export default router;
