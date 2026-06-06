import prisma from '../config/prisma';
import { Quotation, QuotationStatus } from '@prisma/client';

export class QuotationRepository {
  async findAll(): Promise<Quotation[]> {
    return prisma.quotation.findMany({
      include: { vendor: true, rfq: true },
      orderBy: { createdAt: 'desc' }
    });
  }

  async findByRfq(rfqId: string): Promise<Quotation[]> {
    return prisma.quotation.findMany({
      where: { rfqId },
      include: { vendor: true, items: true }
    });
  }

  async create(data: any): Promise<Quotation> {
    const { items, ...quotationData } = data;
    return prisma.quotation.create({
      data: {
        ...quotationData,
        items: {
          create: items
        }
      },
      include: { items: true }
    });
  }

  async updateStatus(id: string, status: QuotationStatus): Promise<Quotation> {
    return prisma.quotation.update({
      where: { id },
      data: { status }
    });
  }
}
