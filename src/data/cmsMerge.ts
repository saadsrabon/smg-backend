type CmsImage = { key: string; url?: string; sortOrder?: number };

export function mergeCmsImages(
  existingImages: CmsImage[] | undefined,
  seededImages: CmsImage[] | undefined
): CmsImage[] {
  const existing = existingImages || [];
  const seeded = seededImages || [];
  return seeded.map((seedImg) => {
    const kept = existing.find((img) => img.key === seedImg.key);
    return kept?.url ? kept : seedImg;
  });
}

/** Add new seed keys without overwriting admin-edited values; preserve uploaded images. */
export function mergeSectionContent(
  existing: Record<string, unknown>,
  seeded: Record<string, unknown>
): Record<string, unknown> {
  const merged: Record<string, unknown> = { ...existing };

  for (const [key, value] of Object.entries(seeded)) {
    if (key === 'images' || key === 'testimonials') continue;
    if (merged[key] === undefined || merged[key] === null || merged[key] === '') {
      merged[key] = value;
    }
  }

  if (seeded.testimonials) {
    const existingArr = existing.testimonials;
    const hasTestimonials = Array.isArray(existingArr) && existingArr.length > 0;
    if (!hasTestimonials) {
      if (existing.testimonial && typeof existing.testimonial === 'object') {
        merged.testimonials = [existing.testimonial];
      } else {
        merged.testimonials = seeded.testimonials;
      }
    }
  }

  if (seeded.images) {
    merged.images = mergeCmsImages(
      existing.images as CmsImage[] | undefined,
      seeded.images as CmsImage[] | undefined
    );
  }

  return merged;
}
