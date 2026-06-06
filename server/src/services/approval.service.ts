import prisma from '../config/prisma';
import { POStatus } from '@prisma/client';

export class ApprovalService {
  async getPendingApprovals() {
    return prisma.purchaseOrder.findMany({
      where: { status: 'PENDING' },
      include: {
        quotation: {
          include: {
            vendor: true,
            rfq: true
          }
        }
      }
    });
  }

  async processApproval(poId: string, status: 'APPROVED' | 'REJECTED', managerId: string) {
    return prisma.purchaseOrder.update({
      where: { id: poId },
      data: {
        status: status === 'APPROVED' ? POStatus.APPROVED : POStatus.REJECTED,
        approvedById: managerId,
        updatedAt: new Date()
      }
    });
  }

  // SLA Tracking Logic
  async getSLAStats() {
    const closedPOs = await prisma.purchaseOrder.findMany({
      where: { status: { in: ['APPROVED', 'REJECTED'] } },
      select: { createdAt: true, updatedAt: true }
    });

    const averageApprovalTime = closedPOs.reduce((acc: number, po: any) => {
      const duration = po.updatedAt.getTime() - po.createdAt.getTime();
      return acc + duration;
    }, 0) / (closedPOs.length || 1);

    return {
      averageApprovalTimeHours: (averageApprovalTime / (1000 * 60 * 60)).toFixed(2),
      totalProcessed: closedPOs.length
    };
  }
}
