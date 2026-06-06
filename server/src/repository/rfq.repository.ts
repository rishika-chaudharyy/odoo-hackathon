import prisma from '../config/prisma';
import { RFQ, RFQStatus } from '@prisma/client';

export class RFQRepository {
  async findAll(): Promise<RFQ[]> {
    return prisma.rFQ.findMany({
      include: { createdBy: { select: { name: true } }, _count: { select: { quotations: true } } },
      orderBy: { createdAt: 'desc' }
    });
  }

  async findById(id: string): Promise<RFQ | null> {
    return prisma.rFQ.findUnique({
      where: { id },
      include: { 
        createdBy: { select: { name: true } },
        items: true,
        quotations: { include: { vendor: true, items: true } }
      }
    });
  }

  async create(data: any): Promise<RFQ> {
    const { items, ...rfqData } = data;
    return prisma.rFQ.create({
      data: {
        ...rfqData,
        items: {
          create: items
        }
      },
      include: { items: true }
    });
  }

  async updateStatus(id: string, status: RFQStatus): Promise<RFQ> {
    return prisma.rFQ.update({
      where: { id },
      data: { status }
    });
  }
}
