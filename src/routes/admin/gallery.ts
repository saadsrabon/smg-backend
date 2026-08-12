import { Router } from 'express';
import { eq, asc, and } from 'drizzle-orm';
import { requireDb } from '../../db/index.js';
import { galleryCategories, galleryItems } from '../../db/schema.js';
import { authMiddleware } from '../../middleware/auth.js';
import { requireRole } from '../../middleware/rbac.js';

const router = Router();

router.use(authMiddleware);
router.use(requireRole('gallery'));

router.get('/categories', async (_req, res) => {
  try {
    const db = requireDb();
    const categories = await db
      .select()
      .from(galleryCategories)
      .orderBy(asc(galleryCategories.sortOrder));
    res.json(categories);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.post('/categories', async (req, res) => {
  try {
    const { slug, nameEn, nameBn, sortOrder, isActive } = req.body;
    const normalizedSlug = String(slug ?? '').trim().toLowerCase();
    if (!normalizedSlug || !nameEn) {
      res.status(400).json({ error: 'Slug and English name are required' });
      return;
    }
    if (normalizedSlug === 'all') {
      res.status(400).json({ error: 'Slug "all" is reserved for the gallery filter' });
      return;
    }
    const db = requireDb();
    const [created] = await db
      .insert(galleryCategories)
      .values({
        slug: normalizedSlug,
        nameEn,
        nameBn,
        sortOrder: sortOrder ?? 0,
        isActive: isActive ?? true,
      })
      .returning();
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.patch('/categories/:id', async (req, res) => {
  try {
    const db = requireDb();
    const [updated] = await db
      .update(galleryCategories)
      .set(req.body)
      .where(eq(galleryCategories.id, req.params.id))
      .returning();
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.delete('/categories/:id', async (req, res) => {
  try {
    const db = requireDb();
    await db.delete(galleryCategories).where(eq(galleryCategories.id, req.params.id));
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.get('/items', async (req, res) => {
  try {
    const db = requireDb();
    const categorySlug = (req.query.category as string | undefined)?.trim().toLowerCase();

    let categoryId: string | undefined;
    if (categorySlug && categorySlug !== 'all') {
      const [cat] = await db
        .select()
        .from(galleryCategories)
        .where(eq(galleryCategories.slug, categorySlug))
        .limit(1);
      if (!cat) {
        res.json([]);
        return;
      }
      categoryId = cat.id;
    }

    const baseQuery = db
      .select({
        item: galleryItems,
        category: galleryCategories,
      })
      .from(galleryItems)
      .innerJoin(galleryCategories, eq(galleryItems.categoryId, galleryCategories.id));

    const items = categoryId
      ? await baseQuery
          .where(eq(galleryItems.categoryId, categoryId))
          .orderBy(asc(galleryItems.sortOrder))
      : await baseQuery.orderBy(asc(galleryItems.sortOrder));
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.post('/items', async (req, res) => {
  try {
    const db = requireDb();
    const [created] = await db
      .insert(galleryItems)
      .values({ ...req.body, uploadedBy: req.user!.sub })
      .returning();
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.patch('/items/:id', async (req, res) => {
  try {
    const db = requireDb();
    const [updated] = await db
      .update(galleryItems)
      .set(req.body)
      .where(eq(galleryItems.id, req.params.id))
      .returning();
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.delete('/items/:id', async (req, res) => {
  try {
    const db = requireDb();
    await db.delete(galleryItems).where(eq(galleryItems.id, req.params.id));
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

export default router;
