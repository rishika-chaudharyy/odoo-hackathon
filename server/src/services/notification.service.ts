import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class NotificationService {
  static async notify(userId: string, title: string, message: string, type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR' = 'INFO') {
    // In a real app, I'd use Socket.io or Firebase
    console.log(`Notification to User ${userId}: [${type}] ${title} - ${message}`);
    
    // Check if notification table exists (it should based on our schema)
    try {
      return await (prisma as any).notification.create({
        data: {
          userId,
          title,
          message,
          type,
          isRead: false
        }
      });
    } catch (e) {
      console.warn("Notification table might be missing or schema mismatch", e);
      return null;
    }
  }

  static async getForUser(userId: string) {
    try {
      return await (prisma as any).notification.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' }
      });
    } catch (e) {
      return [];
    }
  }
}
