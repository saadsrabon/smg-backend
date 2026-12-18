import { Router } from 'express';
import { eq } from 'drizzle-orm';
import { requireDb } from '../../db/index.js';
import { cmsHomepageSections } from '../../db/schema.js';
import { authMiddleware } from '../../middleware/auth.js';
import { requireRole } from '../../middleware/rbac.js';
import { SECTION_KEYS, type SectionKey } from '../../types/index.js';
import {
  isSectionKey,
  resolveSectionContent,
  sectionDefaults,
  syncSharedFields,
} from '../../data/cmsContent.js';

type Content = Record<string, unknown>;

const router = Router();

router.use(authMiddleware);

async function findSection(sectionKey: SectionKey) {
  const db = requireDb();
  const [row] = await db
    .select()
    .from(cmsHomepageSections)
    .where(eq(cmsHomepageSections.sectionKey, sectionKey))
    .limit(1);
  return row;
}

/** Section as the admin sees it: stored content completed with defaults, plus the defaults. */
function presentSection(sectionKey: SectionKey, row?: Awaited<ReturnType<typeof findSection>>) {
  return {
    sectionKey,
    contentEn: resolveSectionContent(sectionKey, 'en', row?.contentEn),
    contentBn: resolveSectionContent(sectionKey, 'bn', row?.contentBn),
    ...sectionDefaults(sectionKey),
    updatedBy: row?.updatedBy ?? null,
    updatedAt: row?.updatedAt ?? null,
  };
}

async function upsertSection(
  sectionKey: SectionKey,
  contentEn: Content,
  contentBn: Content,
  userId: string
) {
  const db = requireDb();
  const existing = await findSection(sectionKey);

  if (existing) {
    await db
      .update(cmsHomepageSections)
      .set({ contentEn, contentBn, updatedBy: userId, updatedAt: new Date() })
      .where(eq(cmsHomepageSections.sectionKey, sectionKey));
  } else {
    await db.insert(cmsHomepageSections).values({ sectionKey, contentEn, contentBn, updatedBy: userId });
  }

  return presentSection(sectionKey, await findSection(sectionKey));
}

router.get('/homepage', requireRole('cmsText', 'cmsImages'), async (_req, res) => {
  try {
    const db = requireDb();
    const rows = await db.select().from(cmsHomepageSections);
    res.json(SECTION_KEYS.map((key) => presentSection(key, rows.find((r) => r.sectionKey === key))));
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.get('/homepage/:sectionKey', requireRole('cmsText', 'cmsImages', 'founderModal'), async (req, res) => {
  try {
    const sectionKey = req.params.sectionKey as string;
    if (!isSectionKey(sectionKey)) {
      res.status(400).json({ error: 'Invalid section key' });
      return;
    }
    res.json(presentSection(sectionKey, await findSection(sectionKey)));
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.put('/homepage/:sectionKey', requireRole('cmsText', 'cmsImages', 'founderModal'), async (req, res) => {
  try {
    const sectionKey = req.params.sectionKey as string;
    if (!isSectionKey(sectionKey)) {
      res.status(400).json({ error: 'Invalid section key' });
      return;
    }

    const role = req.user!.role;
    const canEditText = ['super_admin', 'admin', 'manager'].includes(role);
    const canEditImages = ['super_admin', 'admin', 'manager', 'media_manager'].includes(role);

    if (!canEditText && !canEditImages) {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }
    if (sectionKey === 'founder_modal' && !canEditText) {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }

    const { contentEn, contentBn } = req.body as { contentEn?: Content; contentBn?: Content };

    const existing = await findSection(sectionKey);
    const prevEn = resolveSectionContent(sectionKey, 'en', existing?.contentEn);
    const prevBn = resolveSectionContent(sectionKey, 'bn', existing?.contentBn);

    const merge = (prev: Content, incoming?: Content): Content => {
      if (!incoming) return prev;
      if (!canEditText) return { ...prev, images: incoming.images ?? prev.images };
      return {
        ...prev,
        ...incoming,
        images: canEditImages ? (incoming.images ?? prev.images) : prev.images,
      };
    };

    const locale = (l: 'en' | 'bn', c: Content) => resolveSectionContent(sectionKey, l, c);
    const nextEn = locale('en', merge(prevEn, contentEn));
    const nextBn = locale('bn', syncSharedFields(sectionKey, nextEn, merge(prevBn, contentBn)));

    res.json(await upsertSection(sectionKey, nextEn, nextBn, req.user!.sub));
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.get('/founder-modal', requireRole('founderModal'), async (_req, res) => {
  try {
    res.json(presentSection('founder_modal', await findSection('founder_modal')));
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

router.put('/founder-modal', requireRole('founderModal'), async (req, res) => {
  try {
    const { contentEn, contentBn } = req.body as { contentEn?: Content; contentBn?: Content };
    const existing = await findSection('founder_modal');
    const nextEn = resolveSectionContent('founder_modal', 'en', { ...(existing?.contentEn as Content), ...contentEn });
    const nextBn = resolveSectionContent(
      'founder_modal',
      'bn',
      syncSharedFields('founder_modal', nextEn, { ...(existing?.contentBn as Content), ...contentBn })
    );
    res.json(await upsertSection('founder_modal', nextEn, nextBn, req.user!.sub));
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

export default router;
