/** In-app notification messages sent from admin to visitor sessions */

export type NotificationMessage = {
  id: string;
  /** Target visitor session id */
  sessionId: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
};

export type NotificationItem = NotificationMessage;

export const notifications: NotificationMessage[] = [];
