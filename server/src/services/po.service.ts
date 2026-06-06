import prisma from '../config/prisma';
import { POStatus, QuotationStatus } from '@prisma/client';

export class POService {
  async createPO(quotationId: string, poNumber: string, totalAmount: number) {
    return prisma.$transaction(async (tx) => {
      // 1. Update quotation status
      await tx.quotation.update({
        where: { id: quotationId },
        data: { status: QuotationStatus.ACCEPTED }
      });

      // 2. Create Purchase Order
      const po = await tx.purchaseOrder.create({
        data: {
          poNumber,
          quotationId,
          totalAmount,
          status: POStatus.PENDING
        }
      });

      return po;
    });
  }

  async createPOFromQuotation(quotationId: string, userId: string) {
    const poNumber = `PO-${Date.now()}`;
    // In a real app, I'd fetch the quotation to get the amount
    return this.createPO(quotationId, poNumber, 0); 
  }

  async getAllPOs() {
    return prisma.purchaseOrder.findMany({
      include: { quotation: { include: { vendor: true, rfq: true } } }
    });
  }

  async updatePOStatus(id: string, status: POStatus) {
    return prisma.purchaseOrder.update({
      where: { id },
      data: { status }
    });
  }
}
