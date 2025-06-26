export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  timestamp: Date;
  read: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
  autoHide?: boolean;
  duration?: number; // in milliseconds
}

export interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
}

export interface ToastPosition {
  top?: number | string;
  bottom?: number | string;
  left?: number | string;
  right?: number | string;
}
