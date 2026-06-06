import prisma from '../config/prisma';
import { User, Role } from '@prisma/client';

export class UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { email },
      include: { vendor: true }
    });
  }

  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { id },
      include: { vendor: true }
    });
  }

  async create(data: any): Promise<User> {
    return prisma.user.create({
      data
    });
  }

  async update(id: string, data: any): Promise<User> {
    return prisma.user.update({
      where: { id },
      data
    });
  }
}
