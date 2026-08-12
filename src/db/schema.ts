import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  pgEnum,
} from 'drizzle-orm/pg-core';

export const userRoleEnum = pgEnum('user_role', [
  'super_admin',
  'admin',
  'manager',
  'media_manager',
]);

export const mediaTypeEnum = pgEnum('media_type', ['photo', 'video']);

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  name: text('name').notNull().default(''),
  passwordHash: text('password_hash').notNull(),
  role: userRoleEnum('role').notNull().default('manager'),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const galleryCategories = pgTable('gallery_categories', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: text('slug').notNull().unique(),
  nameEn: text('name_en').notNull(),
  nameBn: text('name_bn').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const galleryItems = pgTable('gallery_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  categoryId: uuid('category_id')
    .notNull()
    .references(() => galleryCategories.id, { onDelete: 'cascade' }),
  type: mediaTypeEnum('type').notNull().default('photo'),
  cloudinaryPublicId: text('cloudinary_public_id'),
  url: text('url').notNull(),
  thumbnailUrl: text('thumbnail_url'),
  titleEn: text('title_en').notNull().default(''),
  titleBn: text('title_bn').notNull().default(''),
  descriptionEn: text('description_en').notNull().default(''),
  descriptionBn: text('description_bn').notNull().default(''),
  videoUrl: text('video_url'),
  sortOrder: integer('sort_order').notNull().default(0),
  isPublished: boolean('is_published').notNull().default(true),
  uploadedBy: uuid('uploaded_by').references(() => users.id),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const cmsHomepageSections = pgTable('cms_homepage_sections', {
  sectionKey: text('section_key').primaryKey(),
  contentEn: jsonb('content_en').notNull().default({}),
  contentBn: jsonb('content_bn').notNull().default({}),
  updatedBy: uuid('updated_by').references(() => users.id),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export type UserRole = (typeof userRoleEnum.enumValues)[number];
export type SectionContent = Record<string, unknown>;
