import { Router } from 'express';
import { eq } from 'drizzle-orm';
import { requireDb } from '../../db/index.js';
import { cmsHomepageSections } from '../../db/schema.js';
import { authMiddleware } from '../../middleware/auth.js';
import { requireRole } from '../../middleware/rbac.js';
import { SECTION_KEYS, type SectionKey } from '../../types/index.js';
import { normalizeImpactSectionContent } from '../../types/cmsSections.js';

const router = Router();

router.use(authMiddleware);

async function upsertSection(
  sectionKey: SectionKey,
  contentEn: Record<string, unknown>,
  contentBn: Record<string, unknown>,
  userId: string
) {
  const db = requireDb();
  const [existing] = await db
    .select()
    .from(cmsHomepageSections)
    .where(eq(cmsHomepageSections.sectionKey, sectionKey))
    .limit(1);

  if (existing) {
    await db
      .update(cmsHomepageSections)
      .set({
        contentEn,
        contentBn,
        updatedBy: userId,
        updatedAt: new Date(),
      })
      .where(eq(cmsHomepageSections.sectionKey, sectionKey));
  } else {
    await db.insert(cmsHomepageSections).values({
      sectionKey,
      contentEn,
      contentBn,
      updatedBy: userId,
    });
  }

  const [updated] = await db
    .select()
    .from(cmsHomepageSections)
    .where(eq(cmsHomepageSections.sectionKey, sectionKey))
    .limit(1);
  return updated;
}

router.get('/homepage', requireRole('cmsText', 'cmsImages'), async (_req, res) => {
  try {
    const db = requireDb();
    const sections = await db.select().from(cmsHomepageSections);
    res.json(sections);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.get('/homepage/:sectionKey', requireRole('cmsText', 'cmsImages', 'founderModal'), async (req, res) => {
  try {
    const sectionKey = req.params.sectionKey as SectionKey;
    if (!SECTION_KEYS.includes(sectionKey)) {
      res.status(400).json({ error: 'Invalid section key' });
      return;
    }
    const db = requireDb();
    const [section] = await db
      .select()
      .from(cmsHomepageSections)
      .where(eq(cmsHomepageSections.sectionKey, sectionKey))
      .limit(1);
    if (!section) {
      res.status(404).json({ error: 'Section not found' });
      return;
    }
    res.json(section);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.put('/homepage/:sectionKey', requireRole('cmsText', 'cmsImages', 'founderModal'), async (req, res) => {
  try {
    const sectionKey = req.params.sectionKey as SectionKey;
    if (!SECTION_KEYS.includes(sectionKey)) {
      res.status(400).json({ error: 'Invalid section key' });
      return;
    }

    const role = req.user!.role;
    const canEditText = ['super_admin', 'admin', 'manager'].includes(role);
    const canEditImages = ['super_admin', 'admin', 'manager', 'media_manager'].includes(role);

    if (sectionKey === 'founder_modal' && !canEditText) {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }

    const { contentEn, contentBn } = req.body as {
      contentEn?: Record<string, unknown>;
      contentBn?: Record<string, unknown>;
    };

    const db = requireDb();
    const [existing] = await db
      .select()
      .from(cmsHomepageSections)
      .where(eq(cmsHomepageSections.sectionKey, sectionKey))
      .limit(1);

    const prevEn = (existing?.contentEn as Record<string, unknown>) || {};
    const prevBn = (existing?.contentBn as Record<string, unknown>) || {};

    const merge = (
      prev: Record<string, unknown>,
      incoming?: Record<string, unknown>
    ): Record<string, unknown> => {
      if (!incoming) return prev;
      if (!canEditText && canEditImages) {
        return { ...prev, images: incoming.images ?? prev.images };
      }
      if (canEditText) {
        const merged = {
          ...prev,
          ...incoming,
          images: canEditImages ? (incoming.images ?? prev.images) : prev.images,
        };
        return sectionKey === 'impact' ? normalizeImpactSectionContent(merged) : merged;
      }
      return prev;
    };

    const updated = await upsertSection(
      sectionKey,
      merge(prevEn, contentEn),
      merge(prevBn, contentBn),
      req.user!.sub
    );
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.get('/founder-modal', requireRole('founderModal'), async (_req, res) => {
  try {
    const db = requireDb();
    const [section] = await db
      .select()
      .from(cmsHomepageSections)
      .where(eq(cmsHomepageSections.sectionKey, 'founder_modal'))
      .limit(1);
    res.json(section || null);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.put('/founder-modal', requireRole('founderModal'), async (req, res) => {
  try {
    const { contentEn, contentBn } = req.body as {
      contentEn?: Record<string, unknown>;
      contentBn?: Record<string, unknown>;
    };
    const updated = await upsertSection(
      'founder_modal',
      contentEn || {},
      contentBn || {},
      req.user!.sub
    );
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

export default router;
