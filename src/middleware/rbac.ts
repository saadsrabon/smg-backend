import type { Request, Response, NextFunction } from 'express';
import { hasPermission } from '../types/index.js';
import type { UserRole } from '../db/schema.js';

type Permission = Parameters<typeof hasPermission>[1];

export function requireRole(...permissions: Permission[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const allowed = permissions.some((p) => hasPermission(req.user!.role as UserRole, p));
    if (!allowed) {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }
    next();
  };
}
