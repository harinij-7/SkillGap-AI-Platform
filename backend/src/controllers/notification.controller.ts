import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../config/prisma';

export class NotificationController {
  /**
   * Get User Notifications
   */
  static async getNotifications(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

      const notifications = await prisma.notification.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' }
      });

      const unreadCount = notifications.filter(n => !n.isRead).length;

      return res.json({ success: true, unreadCount, notifications });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to fetch notifications' });
    }
  }

  /**
   * Mark Notification as Read
   */
  static async markAsRead(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      await prisma.notification.update({
        where: { id },
        data: { isRead: true }
      });
      return res.json({ success: true, message: 'Notification marked as read' });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to update notification' });
    }
  }

  /**
   * Mark All as Read
   */
  static async markAllAsRead(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

      await prisma.notification.updateMany({
        where: { userId, isRead: false },
        data: { isRead: true }
      });

      return res.json({ success: true, message: 'All notifications marked as read' });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to update notifications' });
    }
  }
}
