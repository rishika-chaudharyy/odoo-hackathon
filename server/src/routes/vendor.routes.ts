import { Router } from 'express';
import { VendorController } from '../controllers/vendor.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authenticate, authorize('ADMIN', 'PROCUREMENT_OFFICER'), VendorController.getAll);
router.get('/:id', authenticate, VendorController.getOne);
router.post('/', authenticate, authorize('ADMIN', 'PROCUREMENT_OFFICER'), VendorController.create);

export default router;
