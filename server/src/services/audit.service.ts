import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class AuditService {
  static async log(userId: string, activity: string, details?: any, entityType?: string, entityId?: string) {
    return prisma.activityLog.create({
      data: {
        userId,
        activity,
        details: details ? JSON.stringify(details) : undefined,
        entityType,
        entityId
      }
    });
  }

  static async getLogs(limit = 100) {
    return prisma.activityLog.findMany({
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true, role: true } } }
    });
  }
}
