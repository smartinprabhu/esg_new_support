import { notificationService } from '../services/notificationService';
import { Notification } from '../types';

class NotificationController {
  // Get notifications
  async getNotifications(): Promise<{ success: boolean; data?: Notification[]; error?: string }> {
    try {
      const response = await notificationService.getNotifications();
      
      return {
        success: response.success,
        data: response.data,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to fetch notifications'
      };
    }
  }

  // Mark notification as read
  async markAsRead(notificationId: string): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      // Validate input
      if (!notificationId) {
        return {
          success: false,
          error: 'Notification ID is required'
        };
      }

      const response = await notificationService.markAsRead(notificationId);
      
      return {
        success: response.success,
        message: response.message,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to mark notification as read'
      };
    }
  }

  // Mark all notifications as read
  async markAllAsRead(): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      const response = await notificationService.markAllAsRead();
      
      return {
        success: response.success,
        message: response.message,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to mark all notifications as read'
      };
    }
  }

  // Delete notification
  async deleteNotification(notificationId: string): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      // Validate input
      if (!notificationId) {
        return {
          success: false,
          error: 'Notification ID is required'
        };
      }

      const response = await notificationService.deleteNotification(notificationId);
      
      return {
        success: response.success,
        message: response.message,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to delete notification'
      };
    }
  }

  // Get unread count
  async getUnreadCount(): Promise<{ success: boolean; data?: number; error?: string }> {
    try {
      const response = await notificationService.getUnreadCount();
      
      return {
        success: response.success,
        data: response.data,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to get unread count'
      };
    }
  }

  // Create notification
  async createNotification(notification: Omit<Notification, 'id' | 'createdAt'>): Promise<{ success: boolean; data?: Notification; error?: string }> {
    try {
      // Validate input
      if (!notification.title || !notification.message) {
        return {
          success: false,
          error: 'Title and message are required'
        };
      }

      if (!['info', 'success', 'warning', 'error'].includes(notification.type)) {
        return {
          success: false,
          error: 'Invalid notification type'
        };
      }

      const response = await notificationService.createNotification(notification);
      
      return {
        success: response.success,
        data: response.data,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to create notification'
      };
    }
  }

  // Get notifications by type
  async getNotificationsByType(type: Notification['type']): Promise<{ success: boolean; data?: Notification[]; error?: string }> {
    try {
      // Validate input
      if (!['info', 'success', 'warning', 'error'].includes(type)) {
        return {
          success: false,
          error: 'Invalid notification type'
        };
      }

      const response = await notificationService.getNotificationsByType(type);
      
      return {
        success: response.success,
        data: response.data,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to get notifications by type'
      };
    }
  }

  // Get recent notifications (last 7 days)
  async getRecentNotifications(): Promise<{ success: boolean; data?: Notification[]; error?: string }> {
    try {
      const response = await notificationService.getNotifications();
      
      if (response.success && response.data) {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
        const recentNotifications = response.data.filter(notification => 
          notification.createdAt >= sevenDaysAgo
        );
        
        return {
          success: true,
          data: recentNotifications
        };
      } else {
        return {
          success: false,
          error: response.error || 'Failed to fetch notifications'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'Failed to get recent notifications'
      };
    }
  }

  // Get notification statistics
  async getNotificationStatistics(): Promise<{ success: boolean; data?: { total: number; unread: number; byType: { info: number; success: number; warning: number; error: number } }; error?: string }> {
    try {
      const [notificationsResponse, unreadResponse] = await Promise.all([
        notificationService.getNotifications(),
        notificationService.getUnreadCount()
      ]);

      if (!notificationsResponse.success || !unreadResponse.success) {
        return {
          success: false,
          error: 'Failed to fetch notification data'
        };
      }

      const notifications = notificationsResponse.data || [];
      const unreadCount = unreadResponse.data || 0;

      const byType = {
        info: notifications.filter(n => n.type === 'info').length,
        success: notifications.filter(n => n.type === 'success').length,
        warning: notifications.filter(n => n.type === 'warning').length,
        error: notifications.filter(n => n.type === 'error').length
      };

      return {
        success: true,
        data: {
          total: notifications.length,
          unread: unreadCount,
          byType
        }
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to calculate notification statistics'
      };
    }
  }

  // Bulk mark notifications as read
  async bulkMarkAsRead(notificationIds: string[]): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      // Validate input
      if (!notificationIds || notificationIds.length === 0) {
        return {
          success: false,
          error: 'Notification IDs are required'
        };
      }

      // Mark each notification as read
      const promises = notificationIds.map(id => notificationService.markAsRead(id));
      await Promise.all(promises);

      return {
        success: true,
        message: `${notificationIds.length} notifications marked as read`
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to mark notifications as read'
      };
    }
  }

  // Bulk delete notifications
  async bulkDeleteNotifications(notificationIds: string[]): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      // Validate input
      if (!notificationIds || notificationIds.length === 0) {
        return {
          success: false,
          error: 'Notification IDs are required'
        };
      }

      // Delete each notification
      const promises = notificationIds.map(id => notificationService.deleteNotification(id));
      await Promise.all(promises);

      return {
        success: true,
        message: `${notificationIds.length} notifications deleted`
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to delete notifications'
      };
    }
  }
}

export const notificationController = new NotificationController();
