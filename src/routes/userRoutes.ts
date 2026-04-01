import { Router } from 'express';
import { getUsers, updateUser } from '../controllers/userController';
import { authenticate, requireRole } from '../middlewares/authMiddleware';

const router = Router();

router.use(authenticate);
router.use(requireRole(['ADMIN']));

router.get('/', getUsers);
router.put('/:id', updateUser);

export default router;