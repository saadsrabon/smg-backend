# SMG Backend API

Express + Drizzle + NeonDB API for Shomajgori Foundation.

**Production:** `https://api.shomajgori.org`

## Setup

```bash
cp .env.example .env
# Set DATABASE_URL (Neon), JWT_SECRET, Cloudinary credentials
npm install
npm run db:push
npm run db:seed
npm run dev
```

## Scripts

- `npm run dev` — local server on port 3001
- `npm run db:push` — push schema to Neon
- `npm run db:seed` — seed super admin + CMS + gallery categories. Safe to re-run: it only adds missing CMS sections and fields and never overwrites content edited in the admin. Default CMS content lives in `src/data/cmsDefaults.ts` (keep the copies in smg-admin and smgv2 identical).

## Default super admin (after seed)

- Email: `admin@shomajgori.org` (or `SEED_SUPER_ADMIN_EMAIL`)
- Password: `ChangeMe123!` (or `SEED_SUPER_ADMIN_PASSWORD`)
