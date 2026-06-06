import prisma from '../config/prisma';
import { PurchaseOrder, POStatus } from '@prisma/client';

export class PORepository {
  async findAll(): Promise<PurchaseOrder[]> {
    return prisma.purchaseOrder.findMany({
      include: { quotation: { include: { vendor: true, rfq: true } }, approvedBy: { select: { name: true } } }
    });
  }

  async create(data: any): Promise<PurchaseOrder> {
    return prisma.purchaseOrder.create({ data });
  }

  async updateStatus(id: string, status: POStatus, approvedById?: string): Promise<PurchaseOrder> {
    return prisma.purchaseOrder.update({
      where: { id },
      data: { status, approvedById }
    });
  }
}
