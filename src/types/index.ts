import type { UserRole } from '../db/schema.js';

export type JwtPayload = {
  sub: string;
  email: string;
  role: UserRole;
};

export type AuthUser = JwtPayload & { name: string };

export const SECTION_KEYS = [
  'hero',
  'about',
  'programs',
  'impact',
  'photos',
  'activities',
  'contact',
  'footer',
  'founder_modal',
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export const ROLE_PERMISSIONS = {
  dashboard: ['super_admin', 'admin', 'manager', 'media_manager'] as UserRole[],
  cmsText: ['super_admin', 'admin', 'manager'] as UserRole[],
  cmsImages: ['super_admin', 'admin', 'manager', 'media_manager'] as UserRole[],
  founderModal: ['super_admin', 'admin', 'manager'] as UserRole[],
  gallery: ['super_admin', 'admin', 'media_manager'] as UserRole[],
  preview: ['super_admin', 'admin', 'manager', 'media_manager'] as UserRole[],
  users: ['super_admin'] as UserRole[],
};

export function hasPermission(role: UserRole, permission: keyof typeof ROLE_PERMISSIONS) {
  return ROLE_PERMISSIONS[permission].includes(role);
}
