import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
import { requireDb } from '../db/index.js';
import { users, cmsHomepageSections, galleryCategories } from '../db/schema.js';
import { seedCmsSections, seedGalleryCategories } from '../data/seedContent.js';
import { mergeCmsImages, mergeSectionContent } from '../data/cmsMerge.js';
import { normalizeImpactSectionContent } from '../types/cmsSections.js';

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

  for (const section of seedCmsSections) {
    const [existing] = await db
      .select()
      .from(cmsHomepageSections)
      .where(eq(cmsHomepageSections.sectionKey, section.sectionKey))
      .limit(1);

    if (!existing) {
      await db.insert(cmsHomepageSections).values(section);
      console.log(`Seeded CMS section: ${section.sectionKey}`);
      continue;
    }

    if (section.sectionKey === 'founder_modal' || section.sectionKey === 'hero' || section.sectionKey === 'impact') {
      if (section.sectionKey === 'hero') {
        const mergeHeroContent = (existing: Record<string, unknown>, seeded: Record<string, unknown>) => {
          const existingImages = (existing.images as { key: string; url?: string; sortOrder?: number }[]) || [];
          const seededImages = (seeded.images as { key: string; url?: string; sortOrder?: number }[]) || [];
          const mergedImages = mergeCmsImages(existingImages, seededImages);
          return { ...seeded, images: mergedImages };
        };

        await db
          .update(cmsHomepageSections)
          .set({
            contentEn: mergeHeroContent(
              existing.contentEn as Record<string, unknown>,
              section.contentEn as Record<string, unknown>
            ),
            contentBn: mergeHeroContent(
              existing.contentBn as Record<string, unknown>,
              section.contentBn as Record<string, unknown>
            ),
          })
          .where(eq(cmsHomepageSections.sectionKey, section.sectionKey));
      } else if (section.sectionKey === 'impact') {
        const mergeImpactContent = (existing: Record<string, unknown>, seeded: Record<string, unknown>) =>
          normalizeImpactSectionContent(
            mergeSectionContent(existing, seeded) as Record<string, unknown>
          );

        await db
          .update(cmsHomepageSections)
          .set({
            contentEn: mergeImpactContent(
              existing.contentEn as Record<string, unknown>,
              section.contentEn as Record<string, unknown>
            ),
            contentBn: mergeImpactContent(
              existing.contentBn as Record<string, unknown>,
              section.contentBn as Record<string, unknown>
            ),
          })
          .where(eq(cmsHomepageSections.sectionKey, section.sectionKey));
      } else {
        await db
          .update(cmsHomepageSections)
          .set({ contentEn: section.contentEn, contentBn: section.contentBn })
          .where(eq(cmsHomepageSections.sectionKey, section.sectionKey));
      }
      console.log(`Updated CMS section: ${section.sectionKey}`);
    }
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
