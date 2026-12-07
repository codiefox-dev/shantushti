import { Router } from 'express';
import Product from '../models/Product.js';
import { isDbConnected } from '../config/db.js';
import { memoryStore, sampleProducts } from '../data/memoryStore.js';
import { requireAdminAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { category, search, featured } = req.query;

    if (isDbConnected()) {
      const filter = { active: true };
      if (category && category !== 'All') filter.category = category;
      if (featured === 'true') filter.featured = true;
      if (search) {
        const regex = new RegExp(String(search).trim(), 'i');
        filter.$or = [{ name: regex }, { shortDescription: regex }, { frameStyle: regex }];
      }
      let items = await Product.find(filter).sort({ createdAt: -1 });
      if (items.length === 0 && !search && (!category || category === 'All')) {
        items = sampleProducts;
      }
      return res.json({ products: items });
    }

    let items = [...memoryStore.products].filter((p) => p.active !== false);
    if (category && category !== 'All') {
      items = items.filter((p) => p.category === category);
    }
    if (featured === 'true') {
      items = items.filter((p) => p.featured);
    }
    if (search) {
      const q = String(search).toLowerCase().trim();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          (p.frameStyle || '').toLowerCase().includes(q)
      );
    }
    return res.json({ products: items });
  } catch (err) {
    return next(err);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const item = await Product.findOne({ slug: req.params.slug, active: true });
      if (item) return res.json({ product: item });
    }
    const fallback = memoryStore.products.find((p) => p.slug === req.params.slug);
    if (!fallback) return res.status(404).json({ error: 'Product not found' });
    return res.json({ product: fallback });
  } catch (err) {
    return next(err);
  }
});

router.post('/', requireAdminAuth, async (req, res, next) => {
  try {
    const { name, category, shortDescription, description, frameStyle, fitNote, image, featured } =
      req.body || {};

    if (!name || !category || !shortDescription || !image) {
      return res
        .status(400)
        .json({ error: 'Name, category, shortDescription, and image are required' });
    }

    const slug = `${String(name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString(36)}`;

    const payload = {
      slug,
      name: String(name).trim(),
      category,
      collectionTag: 'Optical Catalogue',
      isSample: false,
      shortDescription: String(shortDescription).trim(),
      description: description ? String(description).trim() : '',
      frameStyle: frameStyle ? String(frameStyle).trim() : '',
      fitNote: fitNote ? String(fitNote).trim() : '',
      image: String(image).trim(),
      featured: Boolean(featured),
      active: true,
    };

    if (isDbConnected()) {
      const created = await Product.create(payload);
      return res.status(201).json({ product: created });
    }

    const created = { _id: `prod-${Date.now()}`, ...payload };
    memoryStore.products.unshift(created);
    return res.status(201).json({ product: created });
  } catch (err) {
    return next(err);
  }
});

router.delete('/:id', requireAdminAuth, async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const removed = await Product.findByIdAndDelete(req.params.id);
      if (!removed) return res.status(404).json({ error: 'Product not found' });
      return res.json({ message: 'Product removed' });
    }
    const idx = memoryStore.products.findIndex((p) => p._id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Product not found' });
    memoryStore.products.splice(idx, 1);
    return res.json({ message: 'Product removed' });
  } catch (err) {
    return next(err);
  }
});

export default router;
