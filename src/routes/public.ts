import { Router } from 'express';
import { eq, asc, and } from 'drizzle-orm';
import { requireDb } from '../db/index.js';
import { cmsHomepageSections, galleryCategories, galleryItems } from '../db/schema.js';
import { CMS_SECTION_KEYS } from '../data/cmsDefaults.js';
import { isSectionKey, resolveSectionContent } from '../data/cmsContent.js';

const router = Router();

router.get('/homepage', async (req, res) => {
  try {
    const locale = (req.query.locale as string) === 'bn' ? 'bn' : 'en';
    const db = requireDb();
    const rows = await db.select().from(cmsHomepageSections);
    const stored = new Map(rows.map((r) => [r.sectionKey, locale === 'bn' ? r.contentBn : r.contentEn]));

    const result: Record<string, unknown> = {};
    for (const key of CMS_SECTION_KEYS) {
      result[key] = resolveSectionContent(key, locale, stored.get(key));
    }
    for (const [key, raw] of stored) {
      if (!isSectionKey(key)) result[key] = raw;
    }

    res.json({ locale, sections: result });
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.get('/gallery/categories', async (_req, res) => {
  try {
    const db = requireDb();
    const categories = await db
      .select()
      .from(galleryCategories)
      .where(eq(galleryCategories.isActive, true))
      .orderBy(asc(galleryCategories.sortOrder));

    res.json(categories.map((c) => ({
      id: c.id,
      slug: c.slug,
      nameEn: c.nameEn,
      nameBn: c.nameBn,
      sortOrder: c.sortOrder,
    })));
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.get('/gallery', async (req, res) => {
  try {
    const db = requireDb();
    const categorySlug = (req.query.category as string | undefined)?.trim().toLowerCase();

    let categoryId: string | undefined;
    if (categorySlug && categorySlug !== 'all') {
      const [cat] = await db
        .select()
        .from(galleryCategories)
        .where(
          and(
            eq(galleryCategories.slug, categorySlug),
            eq(galleryCategories.isActive, true)
          )
        )
        .limit(1);
      if (!cat) {
        res.json([]);
        return;
      }
      categoryId = cat.id;
    }

    const conditions = [
      eq(galleryItems.isPublished, true),
      eq(galleryCategories.isActive, true),
    ];
    if (categoryId) {
      conditions.push(eq(galleryItems.categoryId, categoryId));
    }

    const items = await db
      .select({
        item: galleryItems,
        category: galleryCategories,
      })
      .from(galleryItems)
      .innerJoin(galleryCategories, eq(galleryItems.categoryId, galleryCategories.id))
      .where(and(...conditions))
      .orderBy(asc(galleryItems.sortOrder));

    res.json(
      items.map(({ item, category }) => ({
        id: item.id,
        type: item.type,
        url: item.url,
        thumbnailUrl: item.thumbnailUrl || item.url,
        titleEn: item.titleEn,
        titleBn: item.titleBn,
        descriptionEn: item.descriptionEn,
        descriptionBn: item.descriptionBn,
        videoUrl: item.videoUrl,
        categorySlug: category.slug,
        categoryNameEn: category.nameEn,
        categoryNameBn: category.nameBn,
        sortOrder: item.sortOrder,
      }))
    );
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

export default router;
