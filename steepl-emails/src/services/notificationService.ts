/**
 * Notification Service
 * 
 * Creates and manages notifications for users
 */

import { getPayload } from 'payload';
import config from '@payload-config';

export type NotificationType = 'comment' | 'comment_reply' | 'reaction' | 'mention';

export interface CreateNotificationInput {
  recipientId: string;
  actorId: string;
  type: NotificationType;
  message: string;
  updateId?: string;
  commentId?: string;
}

/**
 * Create a notification
 */
export async function createNotification(input: CreateNotificationInput): Promise<void> {
  try {
    // Don't notify users about their own actions
    if (input.recipientId === input.actorId) {
      return;
    }

    const payload = await getPayload({ config });
    await payload.create({
      collection: 'notifications' as any,
      data: {
        recipient: input.recipientId,
        actor: input.actorId,
        type: input.type,
        message: input.message,
        update: input.updateId,
        comment: input.commentId,
        read: false,
      } as any,
    });
  } catch (error) {
    console.error('[notificationService] Error creating notification:', error);
  }
}

/**
 * Mark notification as read
 */
export async function markNotificationAsRead(notificationId: string): Promise<void> {
  try {
    const payload = await getPayload({ config });
    await payload.update({
      collection: 'notifications' as any,
      id: notificationId,
      data: {
        read: true,
        readAt: new Date().toISOString(),
      } as any,
    });
  } catch (error) {
    console.error('[notificationService] Error marking notification as read:', error);
  }
}

/**
 * Get unread notification count for user
 */
export async function getUnreadCount(userId: string): Promise<number> {
  try {
    const payload = await getPayload({ config });
    const result = await payload.count({
      collection: 'notifications' as any,
      where: {
        recipient: {
          equals: userId,
        },
        read: {
          equals: false,
        },
      },
    });
    return result.totalDocs;
  } catch (error) {
    console.error('[notificationService] Error getting unread count:', error);
    return 0;
  }
}

/**
 * Get notifications for user
 */
export async function getNotifications(userId: string, limit = 20) {
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: 'notifications' as any,
      where: {
        recipient: {
          equals: userId,
        },
      },
      sort: '-createdAt',
      limit,
    });
    return result.docs;
  } catch (error) {
    console.error('[notificationService] Error getting notifications:', error);
    return [];
  }
}
