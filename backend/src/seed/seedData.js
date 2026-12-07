import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db.js';
import Product from '../models/Product.js';
import AdminUser from '../models/AdminUser.js';
import { sampleProducts } from '../data/memoryStore.js';

const runSeed = async () => {
  await connectDB();

  for (const item of sampleProducts) {
    const { _id, ...doc } = item;
    await Product.findOneAndUpdate({ slug: doc.slug }, doc, { upsert: true, new: true });
  }
  console.log(`Seeded ${sampleProducts.length} sample eyewear products.`);

  const adminUsername = (process.env.ADMIN_SEED_USERNAME || '').toLowerCase().trim();
  const adminEmail = (process.env.ADMIN_SEED_EMAIL || '').toLowerCase().trim();
  const adminPassword = process.env.ADMIN_SEED_PASSWORD;
  const adminName = process.env.ADMIN_SEED_NAME || 'Clinic Administrator';

  if ((adminUsername || adminEmail) && adminPassword) {
    const username = adminUsername || adminEmail.split('@')[0];
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    const updateDoc = {
      name: adminName,
      username,
      passwordHash,
      role: 'admin',
      ...(adminEmail ? { email: adminEmail } : {}),
    };
    await AdminUser.findOneAndUpdate({ username }, updateDoc, { upsert: true, new: true });
    console.log(`Seeded admin account with username: ${username}`);
  } else {
    console.log(
      'Skipped admin user creation (set ADMIN_SEED_USERNAME and ADMIN_SEED_PASSWORD in .env to seed an admin account).'
    );
  }

  process.exit(0);
};

runSeed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
