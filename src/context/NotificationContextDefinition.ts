import { createContext } from 'react';
import type { NotificationState } from '../types/notifications';

export interface NotificationContextType {
  state: NotificationState;
  addNotification: (notification: Omit<import('../types/notifications').Notification, 'id' | 'timestamp' | 'read'>) => string;
  removeNotification: (id: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

export const NotificationContext = createContext<NotificationContextType | undefined>(undefined);
