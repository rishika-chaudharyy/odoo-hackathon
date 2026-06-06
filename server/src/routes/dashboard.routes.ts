import { Request, Response, Router } from 'express';
import prisma from '../config/prisma';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

router.get('/stats', authenticate, async (req: Request, res: Response) => {
  try {
    const [vendors, rfqs, pos, quotations] = await Promise.all([
      prisma.vendor.count(),
      prisma.rFQ.count({ where: { status: 'PUBLISHED' } }),
      prisma.purchaseOrder.count({ where: { status: 'PENDING' } }),
      prisma.quotation.findMany({ select: { totalPrice: true } })
    ]);

    const totalSavings = quotations.reduce((acc: number, q: any) => acc + Number(q.totalPrice), 0) * 0.15; // Simulated savings logic

    res.json({
      totalVendors: vendors,
      activeRfqs: rfqs,
      pendingPos: pos,
      totalSavings: totalSavings.toFixed(2)
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/charts', authenticate, async (req: Request, res: Response) => {
  // Simulated chart data
  const data = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 600 },
    { name: 'Apr', value: 800 },
    { name: 'May', value: 500 },
    { name: 'Jun', value: 900 },
  ];
  res.json(data);
});

export default router;
