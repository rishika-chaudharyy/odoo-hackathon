import { Router } from 'express';
import { QuotationController } from '../controllers/quotation.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();
const controller = new QuotationController();

router.post('/', authenticate, authorize('VENDOR'), controller.submit);
router.get('/rfq/:rfqId', authenticate, controller.getByRfq);
router.patch('/:id/status', authenticate, authorize('PROCUREMENT_OFFICER', 'ADMIN'), controller.setStatus);

export default router;
