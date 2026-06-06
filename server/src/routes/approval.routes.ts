import { Router } from 'express';
import { ApprovalService } from '../services/approval.service';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();
const service = new ApprovalService();

router.get('/pending', authenticate, authorize('MANAGER', 'ADMIN'), async (req, res) => {
  const approvals = await service.getPendingApprovals();
  res.json(approvals);
});

router.post('/process', authenticate, authorize('MANAGER', 'ADMIN'), async (req, res) => {
  const { poId, status } = req.body;
  const result = await service.processApproval(poId, status, (req as any).user.id);
  res.json(result);
});

router.get('/sla', authenticate, authorize('ADMIN'), async (req, res) => {
  const stats = await service.getSLAStats();
  res.json(stats);
});

export default router;
