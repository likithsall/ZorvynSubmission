import { Router } from 'express';
import { createRecord, getRecords, updateRecord, deleteRecord } from '../controllers/recordController';
import { authenticate, requireRole } from '../middlewares/authMiddleware';

const router = Router();

router.use(authenticate);

router.get('/', requireRole(['VIEWER', 'ANALYST', 'ADMIN']), getRecords);
router.post('/', requireRole(['ADMIN']), createRecord);
router.put('/:id', requireRole(['ADMIN']), updateRecord);
router.delete('/:id', requireRole(['ADMIN']), deleteRecord);

export default router;