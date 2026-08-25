import type { SectionContent } from '../db/schema.js';

export type CmsImageRef = {
  key: string;
  url: string;
  alt?: string;
  sortOrder?: number;
};

export type ImpactTestimonialContent = {
  quote: string;
  author: string;
  role?: string;
};

/** CMS shape for homepage impact section (stat labels/values are not stored here). */
export type ImpactSectionContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  storyTitle: string;
  storyDescription: string;
  storyBody: string;
  achievementsHeading: string;
  achievements: string[];
  testimonials: ImpactTestimonialContent[];
  images: CmsImageRef[];
};

export const IMPACT_SECTION_KEYS: (keyof ImpactSectionContent)[] = [
  'eyebrow',
  'title',
  'subtitle',
  'storyTitle',
  'storyDescription',
  'storyBody',
  'achievementsHeading',
  'achievements',
  'testimonials',
  'images',
];

function normalizeTestimonial(value: unknown): ImpactTestimonialContent {
  const t = (value ?? {}) as ImpactTestimonialContent;
  return {
    quote: String(t.quote ?? ''),
    author: String(t.author ?? ''),
    ...(t.role ? { role: String(t.role) } : {}),
  };
}

function resolveTestimonials(content: Record<string, unknown>): ImpactTestimonialContent[] {
  const testimonials = content.testimonials;
  if (Array.isArray(testimonials) && testimonials.length > 0) {
    return testimonials.map(normalizeTestimonial).filter((t) => t.quote.trim());
  }

  const legacy = content.testimonial;
  if (legacy && typeof legacy === 'object') {
    const item = normalizeTestimonial(legacy);
    return item.quote.trim() ? [item] : [];
  }

  return [];
}

export function isImpactSectionContent(value: unknown): value is ImpactSectionContent {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.eyebrow === 'string' &&
    typeof v.title === 'string' &&
    typeof v.subtitle === 'string' &&
    typeof v.storyTitle === 'string' &&
    typeof v.storyDescription === 'string' &&
    typeof v.storyBody === 'string' &&
    typeof v.achievementsHeading === 'string' &&
    Array.isArray(v.achievements) &&
    Array.isArray(v.testimonials) &&
    Array.isArray(v.images)
  );
}

/** Strip legacy/unused keys and keep the canonical impact schema. */
export function normalizeImpactSectionContent(content: SectionContent): ImpactSectionContent {
  const {
    eyebrow = '',
    title = '',
    subtitle = '',
    storyTitle = '',
    storyDescription = '',
    storyBody = '',
    achievementsHeading = '',
    achievements = [],
    images = [],
  } = content as Partial<ImpactSectionContent>;

  return {
    eyebrow,
    title,
    subtitle,
    storyTitle,
    storyDescription,
    storyBody,
    achievementsHeading,
    achievements: Array.isArray(achievements) ? achievements.map(String) : [],
    testimonials: resolveTestimonials(content as Record<string, unknown>),
    images: Array.isArray(images) ? (images as CmsImageRef[]) : [],
  };
}
