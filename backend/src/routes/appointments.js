import { Router } from 'express';
import Appointment from '../models/Appointment.js';
import { isDbConnected, isMemoryFallback } from '../config/db.js';
import { memoryStore } from '../data/memoryStore.js';
import { requireAdminAuth } from '../middleware/auth.js';

const router = Router();

const cleanPhone = (value) => String(value || '').replace(/[^\d+\-\s()]/g, '').trim();

router.post('/', async (req, res, next) => {
  try {
    const { name, phone, preferredDate, serviceRequired, message } = req.body || {};

    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({ error: 'Please provide your full name (at least 2 characters).' });
    }

    const normalizedPhone = cleanPhone(phone);
    const digitsOnly = normalizedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      return res.status(400).json({ error: 'Please provide a valid 10-to-15 digit phone number.' });
    }

    if (!preferredDate || String(preferredDate).trim().length < 4) {
      return res.status(400).json({ error: 'Please select a preferred appointment date.' });
    }

    if (!serviceRequired || String(serviceRequired).trim().length < 2) {
      return res.status(400).json({ error: 'Please select the service required.' });
    }

    const payload = {
      name: String(name).trim(),
      phone: normalizedPhone,
      preferredDate: String(preferredDate).trim(),
      serviceRequired: String(serviceRequired).trim(),
      message: message ? String(message).trim() : '',
      status: 'pending',
    };

    if (isDbConnected()) {
      const created = await Appointment.create(payload);
      return res.status(201).json({
        message: 'Appointment request received. Our clinic coordinator will contact you to confirm.',
        appointment: created,
      });
    }

    if (isMemoryFallback()) {
      const created = {
        _id: `appt-${Date.now()}`,
        ...payload,
        createdAt: new Date().toISOString(),
      };
      memoryStore.appointments.unshift(created);
      return res.status(201).json({
        message: 'Appointment request received. Our clinic coordinator will contact you to confirm.',
        appointment: created,
      });
    }

    return res.status(503).json({ error: 'Database unavailable' });
  } catch (err) {
    return next(err);
  }
});

router.get('/', requireAdminAuth, async (_req, res, next) => {
  try {
    if (isDbConnected()) {
      const items = await Appointment.find().sort({ createdAt: -1 }).limit(200);
      return res.json({ appointments: items });
    }
    return res.json({ appointments: memoryStore.appointments });
  } catch (err) {
    return next(err);
  }
});

router.patch('/:id/status', requireAdminAuth, async (req, res, next) => {
  try {
    const { status } = req.body || {};
    if (!['pending', 'confirmed', 'completed', 'cancelled'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    if (isDbConnected()) {
      const updated = await Appointment.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      );
      if (!updated) return res.status(404).json({ error: 'Appointment not found' });
      return res.json({ appointment: updated });
    }

    const target = memoryStore.appointments.find((a) => a._id === req.params.id);
    if (!target) return res.status(404).json({ error: 'Appointment not found' });
    target.status = status;
    return res.json({ appointment: target });
  } catch (err) {
    return next(err);
  }
});

export default router;
