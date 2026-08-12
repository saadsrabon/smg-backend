import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema.js';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.warn('DATABASE_URL is not set. Database operations will fail.');
}

const sql = connectionString ? neon(connectionString) : null;

export const db = sql ? drizzle(sql, { schema }) : (null as unknown as ReturnType<typeof drizzle>);

export function requireDb() {
  if (!db || !connectionString) {
    throw new Error('Database is not configured. Set DATABASE_URL.');
  }
  return db;
}
