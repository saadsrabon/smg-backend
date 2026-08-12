import { Router } from 'express';
import { eq, sql } from 'drizzle-orm';
import { requireDb } from '../../db/index.js';
import { cmsHomepageSections, galleryCategories, galleryItems, users } from '../../db/schema.js';
import { authMiddleware } from '../../middleware/auth.js';
import { requireRole } from '../../middleware/rbac.js';

const router = Router();

router.use(authMiddleware);
router.use(requireRole('dashboard'));

router.get('/stats', async (_req, res) => {
  try {
    const db = requireDb();
    const [galleryCount] = await db.select({ count: sql<number>`count(*)::int` }).from(galleryItems);
    const [categoryCount] = await db.select({ count: sql<number>`count(*)::int` }).from(galleryCategories);
    const [sectionCount] = await db.select({ count: sql<number>`count(*)::int` }).from(cmsHomepageSections);
    const [userCount] = await db.select({ count: sql<number>`count(*)::int` }).from(users);

    const sections = await db.select().from(cmsHomepageSections);
    const lastUpdate = sections.reduce((max: number, s: { updatedAt: Date }) => {
      const t = new Date(s.updatedAt).getTime();
      return t > max ? t : max;
    }, 0);

    res.json({
      galleryItems: galleryCount?.count ?? 0,
      categories: categoryCount?.count ?? 0,
      cmsSections: sectionCount?.count ?? 0,
      users: userCount?.count ?? 0,
      lastCmsUpdate: lastUpdate ? new Date(lastUpdate).toISOString() : null,
    });
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

export default router;
