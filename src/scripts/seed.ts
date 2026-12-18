import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
import { requireDb } from '../db/index.js';
import { users, cmsHomepageSections, galleryCategories } from '../db/schema.js';
import { seedGalleryCategories } from '../data/seedContent.js';
import { CMS_SECTION_KEYS } from '../data/cmsDefaults.js';
import { resolveSectionContent } from '../data/cmsContent.js';

async function seed() {
  const db = requireDb();
  console.log('Seeding database...');

  const email = process.env.SEED_SUPER_ADMIN_EMAIL || 'admin@shomajgori.org';
  const password = process.env.SEED_SUPER_ADMIN_PASSWORD || 'ChangeMe123!';

  const [existingAdmin] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(password, 10);
    await db.insert(users).values({
      email,
      name: 'Super Admin',
      passwordHash,
      role: 'super_admin',
    });
    console.log(`Created super admin: ${email}`);
  } else {
    console.log(`Super admin already exists: ${email}`);
  }

  // Insert missing sections and fill in fields that do not exist yet.
  // Content an editor has saved is never overwritten.
  for (const sectionKey of CMS_SECTION_KEYS) {
    const [existing] = await db
      .select()
      .from(cmsHomepageSections)
      .where(eq(cmsHomepageSections.sectionKey, sectionKey))
      .limit(1);

    const contentEn = resolveSectionContent(sectionKey, 'en', existing?.contentEn);
    const contentBn = resolveSectionContent(sectionKey, 'bn', existing?.contentBn);

    if (!existing) {
      await db.insert(cmsHomepageSections).values({ sectionKey, contentEn, contentBn });
      console.log(`Seeded CMS section: ${sectionKey}`);
      continue;
    }

    await db
      .update(cmsHomepageSections)
      .set({ contentEn, contentBn })
      .where(eq(cmsHomepageSections.sectionKey, sectionKey));
    console.log(`Filled missing fields for CMS section: ${sectionKey}`);
  }

  for (const cat of seedGalleryCategories) {
    const [existing] = await db
      .select()
      .from(galleryCategories)
      .where(eq(galleryCategories.slug, cat.slug))
      .limit(1);
    if (!existing) {
      await db.insert(galleryCategories).values(cat);
      console.log(`Seeded gallery category: ${cat.slug}`);
    }
  }

  console.log('Seed complete.');
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
