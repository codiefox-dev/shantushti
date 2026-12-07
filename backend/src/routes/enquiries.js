import { Router } from 'express';
import ContactEnquiry from '../models/ContactEnquiry.js';
import CampEnquiry from '../models/CampEnquiry.js';
import { isDbConnected, isMemoryFallback } from '../config/db.js';
import { memoryStore } from '../data/memoryStore.js';
import { requireAdminAuth } from '../middleware/auth.js';

const router = Router();

const cleanPhone = (value) => String(value || '').replace(/[^\d+\-\s()]/g, '').trim();

router.post('/contact', async (req, res, next) => {
  try {
    const { name, phone, email, subject, message } = req.body || {};

    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({ error: 'Please enter your name.' });
    }
    const normalizedPhone = cleanPhone(phone);
    const digitsOnly = normalizedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      return res.status(400).json({ error: 'Please provide a valid phone number.' });
    }
    if (!message || String(message).trim().length < 5) {
      return res.status(400).json({ error: 'Please include a short message for our team.' });
    }

    const payload = {
      name: String(name).trim(),
      phone: normalizedPhone,
      email: email ? String(email).trim() : '',
      subject: subject ? String(subject).trim() : 'General Enquiry',
      message: String(message).trim(),
      status: 'new',
    };

    if (isDbConnected()) {
      const created = await ContactEnquiry.create(payload);
      return res.status(201).json({
        message: 'Thank you for contacting us. Our team will respond shortly.',
        enquiry: created,
      });
    }

    if (isMemoryFallback()) {
      const created = {
        _id: `contact-${Date.now()}`,
        ...payload,
        createdAt: new Date().toISOString(),
      };
      memoryStore.contactEnquiries.unshift(created);
      return res.status(201).json({
        message: 'Thank you for contacting us. Our team will respond shortly.',
        enquiry: created,
      });
    }

    return res.status(503).json({ error: 'Database unavailable' });
  } catch (err) {
    return next(err);
  }
});

router.post('/camps', async (req, res, next) => {
  try {
    const {
      organisationName,
      contactPerson,
      phone,
      email,
      organisationType,
      preferredMonth,
      estimatedParticipants,
      location,
      notes,
    } = req.body || {};

    if (!organisationName || String(organisationName).trim().length < 2) {
      return res.status(400).json({ error: 'Organisation name is required.' });
    }
    if (!contactPerson || String(contactPerson).trim().length < 2) {
      return res.status(400).json({ error: 'Contact person name is required.' });
    }
    const normalizedPhone = cleanPhone(phone);
    const digitsOnly = normalizedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      return res.status(400).json({ error: 'Please provide a valid phone number.' });
    }
    if (!location || String(location).trim().length < 2) {
      return res.status(400).json({ error: 'Please enter the camp location or city.' });
    }

    const payload = {
      organisationName: String(organisationName).trim(),
      contactPerson: String(contactPerson).trim(),
      phone: normalizedPhone,
      email: email ? String(email).trim() : '',
      organisationType: organisationType || 'Corporate / Workplace',
      preferredMonth: preferredMonth ? String(preferredMonth).trim() : '',
      estimatedParticipants: estimatedParticipants ? String(estimatedParticipants).trim() : '',
      location: String(location).trim(),
      notes: notes ? String(notes).trim() : '',
      status: 'new',
    };

    if (isDbConnected()) {
      const created = await CampEnquiry.create(payload);
      return res.status(201).json({
        message:
          'Community eye-camp enquiry submitted. Our outreach team will connect to plan the screening.',
        enquiry: created,
      });
    }

    if (isMemoryFallback()) {
      const created = {
        _id: `camp-${Date.now()}`,
        ...payload,
        createdAt: new Date().toISOString(),
      };
      memoryStore.campEnquiries.unshift(created);
      return res.status(201).json({
        message:
          'Community eye-camp enquiry submitted. Our outreach team will connect to plan the screening.',
        enquiry: created,
      });
    }

    return res.status(503).json({ error: 'Database unavailable' });
  } catch (err) {
    return next(err);
  }
});

router.get('/contact', requireAdminAuth, async (_req, res, next) => {
  try {
    if (isDbConnected()) {
      const items = await ContactEnquiry.find().sort({ createdAt: -1 }).limit(200);
      return res.json({ enquiries: items });
    }
    return res.json({ enquiries: memoryStore.contactEnquiries });
  } catch (err) {
    return next(err);
  }
});

router.get('/camps', requireAdminAuth, async (_req, res, next) => {
  try {
    if (isDbConnected()) {
      const items = await CampEnquiry.find().sort({ createdAt: -1 }).limit(200);
      return res.json({ enquiries: items });
    }
    return res.json({ enquiries: memoryStore.campEnquiries });
  } catch (err) {
    return next(err);
  }
});

router.patch('/contact/:id/status', requireAdminAuth, async (req, res, next) => {
  try {
    const { status } = req.body || {};
    if (!['new', 'reviewed', 'resolved'].includes(status)) {
      return res.status(400).json({ error: 'Invalid contact enquiry status' });
    }

    if (isDbConnected()) {
      const updated = await ContactEnquiry.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      );
      if (!updated) return res.status(404).json({ error: 'Enquiry not found' });
      return res.json({ enquiry: updated });
    }

    const target = memoryStore.contactEnquiries.find((e) => e._id === req.params.id);
    if (!target) return res.status(404).json({ error: 'Enquiry not found' });
    target.status = status;
    return res.json({ enquiry: target });
  } catch (err) {
    return next(err);
  }
});

router.patch('/camps/:id/status', requireAdminAuth, async (req, res, next) => {
  try {
    const { status } = req.body || {};
    if (!['new', 'scheduled', 'completed', 'archived'].includes(status)) {
      return res.status(400).json({ error: 'Invalid camp enquiry status' });
    }

    if (isDbConnected()) {
      const updated = await CampEnquiry.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      );
      if (!updated) return res.status(404).json({ error: 'Camp enquiry not found' });
      return res.json({ enquiry: updated });
    }

    const target = memoryStore.campEnquiries.find((e) => e._id === req.params.id);
    if (!target) return res.status(404).json({ error: 'Camp enquiry not found' });
    target.status = status;
    return res.json({ enquiry: target });
  } catch (err) {
    return next(err);
  }
});

export default router;
