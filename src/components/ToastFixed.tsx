import React, { useEffect, useState, useCallback } from 'react';
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from 'lucide-react';
import { Notification } from '../types/notifications';

interface ToastProps {
  notification: Notification;
  onClose: () => void;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  index?: number; // Add index for stacking
}

const Toast: React.FC<ToastProps> = ({ notification, onClose, position = 'top-right', index = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const handleClose = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      onClose();
    }, 300);
  }, [onClose]);

  useEffect(() => {
    setIsVisible(true);

    if (notification.autoHide !== false) {
      const duration = notification.duration || 5000;
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [notification.autoHide, notification.duration, handleClose]);

  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return CheckCircle;
      case 'error':
        return AlertCircle;
      case 'warning':
        return AlertTriangle;
      case 'info':
        return Info;
      default:
        return Info;
    }
  };

  const getTypeStyles = () => {
    switch (notification.type) {
      case 'success':
        return { backgroundColor: '#10b981', borderColor: '#059669' };
      case 'error':
        return { backgroundColor: '#ef4444', borderColor: '#dc2626' };
      case 'warning':
        return { backgroundColor: '#f59e0b', borderColor: '#d97706' };
      case 'info':
        return { backgroundColor: '#3b82f6', borderColor: '#2563eb' };
      default:
        return { backgroundColor: '#6b7280', borderColor: '#4b5563' };
    }
  };

  const getPositionStyles = () => {
    const base = {
      position: 'fixed' as const,
      zIndex: 1000,
    };

    const offset = index * 80; // Stack toasts with 80px spacing

    switch (position) {
      case 'top-right':
        return { ...base, top: `${20 + offset}px`, right: '20px' };
      case 'top-left':
        return { ...base, top: `${20 + offset}px`, left: '20px' };
      case 'bottom-right':
        return { ...base, bottom: `${20 + offset}px`, right: '20px' };
      case 'bottom-left':
        return { ...base, bottom: `${20 + offset}px`, left: '20px' };
      default:
        return { ...base, top: `${20 + offset}px`, right: '20px' };
    }
  };

  const IconComponent = getIcon();
  const typeStyles = getTypeStyles();

  return (
    <div
      style={{
        ...getPositionStyles(),
        transform: `translateX(${isVisible && !isExiting ? '0' : '400px'})`,
        opacity: isVisible && !isExiting ? 1 : 0,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        ...typeStyles,
        borderRadius: '8px',
        padding: '16px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        border: `1px solid ${typeStyles.borderColor}`,
        minWidth: '300px',
        maxWidth: '400px',
        color: 'white',
      }}
      role="alert"
      aria-live="polite"
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
        <IconComponent size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
        
        <div style={{ flex: 1 }}>
          <h4 style={{ margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600' }}>
            {notification.title}
          </h4>
          <p style={{ margin: '0', fontSize: '14px', opacity: 0.9 }}>
            {notification.message}
          </p>
          
          {notification.action && (
            <button
              onClick={notification.action.onClick}
              style={{
                marginTop: '8px',
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '4px',
                padding: '6px 12px',
                color: 'white',
                fontSize: '12px',
                cursor: 'pointer',
                fontWeight: '500',
              }}
            >
              {notification.action.label}
            </button>
          )}
        </div>

        <button
          onClick={handleClose}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            padding: '4px',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0.7,
          }}
          aria-label="Close notification"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default Toast;
