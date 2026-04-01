import { Router } from 'express';
import { getSummary } from '../controllers/summaryController';
import { authenticate, requireRole } from '../middlewares/authMiddleware';

const router = Router();

router.use(authenticate);

router.get('/', requireRole(['ANALYST', 'ADMIN']), getSummary);

export default router;