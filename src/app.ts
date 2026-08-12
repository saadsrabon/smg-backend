import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.js';
import publicRoutes from './routes/public.js';
import cmsRoutes from './routes/admin/cms.js';
import galleryRoutes from './routes/admin/gallery.js';
import usersRoutes from './routes/admin/users.js';
import mediaRoutes from './routes/admin/media.js';
import dashboardRoutes from './routes/admin/dashboard.js';
import { errorHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  const origins = (process.env.CORS_ORIGINS || 'http://localhost:5173,http://localhost:5174')
    .split(',')
    .map((o) => o.trim());

  app.use(
    cors({
      origin: origins,
      credentials: true,
    })
  );
  app.use(cookieParser());
  app.use(express.json({ limit: '10mb' }));

  app.get('/health', (_req, res) => {
    res.json({ ok: true, service: 'smg-backend' });
  });

  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/public', publicRoutes);
  app.use('/api/v1/admin/cms', cmsRoutes);
  app.use('/api/v1/admin/gallery', galleryRoutes);
  app.use('/api/v1/admin/users', usersRoutes);
  app.use('/api/v1/admin/media', mediaRoutes);
  app.use('/api/v1/admin/dashboard', dashboardRoutes);

  app.use(errorHandler);

  return app;
}
