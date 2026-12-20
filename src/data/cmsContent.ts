import {
  CMS_DEFAULTS,
  CMS_DEPRECATED_FIELDS,
  CMS_SECTION_KEYS,
  CMS_SHARED_FIELDS,
  type CmsLocale,
  type CmsSectionKey,
} from './cmsDefaults.js';

type Content = Record<string, unknown>;
type CmsImage = { key: string; url?: string; [k: string]: unknown };

export function isSectionKey(value: string): value is CmsSectionKey {
  return (CMS_SECTION_KEYS as readonly string[]).includes(value);
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function mergeImages(stored: unknown, defaults: unknown): CmsImage[] {
  const kept = Array.isArray(stored) ? (stored as CmsImage[]) : [];
  const extra = (Array.isArray(defaults) ? (defaults as CmsImage[]) : []).filter(
    (img) => !kept.some((k) => k.key === img.key)
  );
  return [...kept, ...clone(extra)];
}

/**
 * Returns stored content completed with defaults. Only fields that are missing get a default
 * value: anything an editor saved (including an empty string or empty list) is kept as-is.
 */
export function resolveSectionContent(
  sectionKey: CmsSectionKey,
  locale: CmsLocale,
  stored?: unknown
): Content {
  const content: Content = { ...((stored && typeof stored === 'object' ? stored : {}) as Content) };
  const defaults = CMS_DEFAULTS[sectionKey][locale];

  // Legacy single impact testimonial -> testimonials list.
  if (sectionKey === 'impact' && !Array.isArray(content.testimonials)) {
    const legacy = content.testimonial;
    if (legacy && typeof legacy === 'object') content.testimonials = [legacy];
  }

  for (const field of CMS_DEPRECATED_FIELDS[sectionKey] ?? []) delete content[field];

  for (const [field, value] of Object.entries(defaults)) {
    if (field === 'images') continue;
    if (content[field] === undefined || content[field] === null) content[field] = clone(value);
  }

  if (defaults.images !== undefined || content.images !== undefined) {
    content.images = mergeImages(content.images, defaults.images);
  }

  return content;
}

/** Copy language-independent fields from the English content into the Bangla content. */
export function syncSharedFields(sectionKey: CmsSectionKey, contentEn: Content, contentBn: Content): Content {
  const shared = CMS_SHARED_FIELDS[sectionKey];
  if (!shared?.length) return contentBn;
  const next = { ...contentBn };
  for (const field of shared) {
    if (contentEn[field] !== undefined) next[field] = clone(contentEn[field]);
  }
  return next;
}

export function sectionDefaults(sectionKey: CmsSectionKey) {
  return {
    defaultsEn: clone(CMS_DEFAULTS[sectionKey].en),
    defaultsBn: clone(CMS_DEFAULTS[sectionKey].bn),
  };
}
