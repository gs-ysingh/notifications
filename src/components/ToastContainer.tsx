import React from 'react';
import Toast from './ToastFixed';
import { Notification } from '../types/notifications';

interface ToastContainerProps {
  notifications: Notification[];
  onClose: (id: string) => void;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  maxToasts?: number;
}

const ToastContainer: React.FC<ToastContainerProps> = ({
  notifications,
  onClose,
  position = 'top-right',
  maxToasts = 5
}) => {
  const getContainerStyles = () => {
    const base = {
      position: 'fixed' as const,
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '12px',
      pointerEvents: 'none' as const,
    };

    switch (position) {
      case 'top-right':
        return { ...base, top: '20px', right: '20px' };
      case 'top-left':
        return { ...base, top: '20px', left: '20px' };
      case 'bottom-right':
        return { ...base, bottom: '20px', right: '20px', flexDirection: 'column-reverse' as const };
      case 'bottom-left':
        return { ...base, bottom: '20px', left: '20px', flexDirection: 'column-reverse' as const };
      default:
        return { ...base, top: '20px', right: '20px' };
    }
  };

  // Limit the number of visible toasts
  const visibleNotifications = notifications.slice(0, maxToasts);

  return (
    <div style={getContainerStyles()}>
      {visibleNotifications.map((notification) => (
        <div key={notification.id} style={{ pointerEvents: 'auto' }}>
          <Toast
            notification={notification}
            onClose={() => onClose(notification.id)}
            position={position}
          />
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
