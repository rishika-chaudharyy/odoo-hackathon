import { Router } from 'express';
import { POController } from '../controllers/po.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();
const controller = new POController();

router.post('/', authenticate, authorize('PROCUREMENT_OFFICER', 'ADMIN'), controller.create);
router.get('/', authenticate, controller.getAll);
router.patch('/:id/status', authenticate, authorize('MANAGER', 'ADMIN'), controller.updateStatus);

export default router;
