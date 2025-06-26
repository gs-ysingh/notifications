import React from 'react';
import { useNotifications } from '../hooks/useNotifications';

interface NotificationBadgeProps {
  className?: string;
  maxCount?: number;
}

export const NotificationBadge = ({ className = '', maxCount = 99 }: NotificationBadgeProps) => {
  const { state } = useNotifications();
  const { unreadCount } = state;

  if (unreadCount === 0) {
    return null;
  }

  const displayCount = unreadCount > maxCount ? `${maxCount}+` : unreadCount.toString();

  return (
    <span
      className={`notification-badge ${className}`}
      style={{
        backgroundColor: '#ef4444',
        color: 'white',
        borderRadius: '50%',
        padding: '2px 6px',
        fontSize: '12px',
        fontWeight: 'bold',
        minWidth: '18px',
        height: '18px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 1,
        ...getPositionStyles()
      }}
      aria-label={`${unreadCount} unread notifications`}
    >
      {displayCount}
    </span>
  );
};

const getPositionStyles = () => ({
  position: 'absolute' as const,
  top: '-8px',
  right: '-8px',
  zIndex: 10,
});

export default NotificationBadge;
