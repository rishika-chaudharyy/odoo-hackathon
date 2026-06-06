import { Router } from 'express';
import { RFQController } from '../controllers/rfq.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authenticate, RFQController.getAll);
router.get('/:id', authenticate, RFQController.getOne);
router.post('/', authenticate, authorize('ADMIN', 'PROCUREMENT_OFFICER'), RFQController.create);
router.patch('/:id/publish', authenticate, authorize('ADMIN', 'PROCUREMENT_OFFICER'), RFQController.publish);

export default router;
