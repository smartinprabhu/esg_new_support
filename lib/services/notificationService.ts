import { Notification, ApiResponse, PaginatedResponse } from '../types';

class NotificationService {
  private baseUrl = process.env.NEXT_PUBLIC_API_URL || '/api';

  // Get notifications
  async getNotifications(): Promise<ApiResponse<Notification[]>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const notifications: Notification[] = [
        {
          id: '1',
          title: 'ESG Report Generated',
          message: 'Your GRI Standards report for Q4 2024 has been successfully generated.',
          type: 'success',
          read: false,
          createdAt: new Date('2024-01-15T10:30:00')
        },
        {
          id: '2',
          title: 'Goal Update Required',
          message: 'Carbon emissions goal is at risk. Please update progress data.',
          type: 'warning',
          read: false,
          createdAt: new Date('2024-01-14T14:20:00')
        },
        {
          id: '3',
          title: 'New ESG Standard Available',
          message: 'ADX ESG standard has been added to your reporting options.',
          type: 'info',
          read: true,
          createdAt: new Date('2024-01-13T09:15:00')
        },
        {
          id: '4',
          title: 'Data Sync Complete',
          message: 'Environmental monitoring data has been synchronized successfully.',
          type: 'success',
          read: true,
          createdAt: new Date('2024-01-12T16:45:00')
        },
        {
          id: '5',
          title: 'System Maintenance',
          message: 'Scheduled maintenance will occur on Sunday at 2 AM UTC.',
          type: 'info',
          read: false,
          createdAt: new Date('2024-01-11T11:00:00')
        }
      ];

      return {
        success: true,
        data: notifications
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to fetch notifications'
      };
    }
  }

  // Mark notification as read
  async markAsRead(notificationId: string): Promise<ApiResponse<null>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      
      return {
        success: true,
        message: 'Notification marked as read'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to mark notification as read'
      };
    }
  }

  // Mark all notifications as read
  async markAllAsRead(): Promise<ApiResponse<null>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return {
        success: true,
        message: 'All notifications marked as read'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to mark all notifications as read'
      };
    }
  }

  // Delete notification
  async deleteNotification(notificationId: string): Promise<ApiResponse<null>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      
      return {
        success: true,
        message: 'Notification deleted successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to delete notification'
      };
    }
  }

  // Get unread count
  async getUnreadCount(): Promise<ApiResponse<number>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 200));
      
      const response = await this.getNotifications();
      if (!response.success || !response.data) {
        throw new Error('Failed to get notifications');
      }

      const unreadCount = response.data.filter(notification => !notification.read).length;

      return {
        success: true,
        data: unreadCount
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to get unread count'
      };
    }
  }

  // Create notification
  async createNotification(notification: Omit<Notification, 'id' | 'createdAt'>): Promise<ApiResponse<Notification>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newNotification: Notification = {
        ...notification,
        id: `notification-${Date.now()}`,
        createdAt: new Date()
      };

      return {
        success: true,
        data: newNotification,
        message: 'Notification created successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to create notification'
      };
    }
  }

  // Get notifications by type
  async getNotificationsByType(type: Notification['type']): Promise<ApiResponse<Notification[]>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const response = await this.getNotifications();
      if (!response.success || !response.data) {
        throw new Error('Failed to get notifications');
      }

      const filteredNotifications = response.data.filter(notification => notification.type === type);

      return {
        success: true,
        data: filteredNotifications
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to get notifications by type'
      };
    }
  }
}

export const notificationService = new NotificationService();
