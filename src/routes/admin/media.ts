import { Router } from 'express';
import { getUploadSignature } from '../../lib/cloudinary.js';
import { authMiddleware } from '../../middleware/auth.js';
import { requireRole } from '../../middleware/rbac.js';

const router = Router();

router.use(authMiddleware);
router.use(requireRole('gallery', 'cmsImages'));

router.post('/sign-upload', (req, res) => {
  try {
    const folder = (req.body?.folder as string) || 'smg-gallery';
    const signature = getUploadSignature(folder);
    res.json(signature);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

export default router;
