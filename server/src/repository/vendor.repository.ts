import prisma from '../config/prisma';
import { Vendor } from '@prisma/client';

export class VendorRepository {
  async findAll(): Promise<Vendor[]> {
    return prisma.vendor.findMany({
      include: { _count: { select: { quotations: true } } }
    });
  }

  async findById(id: string): Promise<Vendor | null> {
    return prisma.vendor.findUnique({
      where: { id },
      include: { quotations: true, users: true }
    });
  }

  async create(data: any): Promise<Vendor> {
    return prisma.vendor.create({
      data
    });
  }

  async update(id: string, data: any): Promise<Vendor> {
    return prisma.vendor.update({
      where: { id },
      data
    });
  }
}
