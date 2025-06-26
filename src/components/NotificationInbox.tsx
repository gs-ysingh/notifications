import React, { useState } from 'react';
import { Bell, Check, CheckCheck, Trash2, X } from 'lucide-react';
import { useNotifications } from '../hooks/useNotifications';
import { formatDistanceToNow } from 'date-fns';

interface NotificationInboxProps {
  className?: string;
  maxHeight?: string;
}

const NotificationInbox: React.FC<NotificationInboxProps> = ({ 
  className = '', 
  maxHeight = '400px' 
}) => {
  const { state, markAsRead, markAllAsRead, removeNotification, clearAll } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);

  const { notifications, unreadCount } = state;

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'success':
        return { backgroundColor: '#ecfdf5', borderColor: '#10b981', color: '#065f46' };
      case 'error':
        return { backgroundColor: '#fef2f2', borderColor: '#ef4444', color: '#991b1b' };
      case 'warning':
        return { backgroundColor: '#fffbeb', borderColor: '#f59e0b', color: '#92400e' };
      case 'info':
        return { backgroundColor: '#eff6ff', borderColor: '#3b82f6', color: '#1e40af' };
      default:
        return { backgroundColor: '#f9fafb', borderColor: '#6b7280', color: '#374151' };
    }
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block' }} className={className}>
      {/* Bell Icon with Badge */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'relative',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: '8px',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        aria-label={`Notifications ${unreadCount > 0 ? `(${unreadCount} unread)` : ''}`}
      >
        <Bell size={24} color="#4b5563" />
        {unreadCount > 0 && (
          <span
            style={{
              position: 'absolute',
              top: '2px',
              right: '2px',
              backgroundColor: '#ef4444',
              color: 'white',
              borderRadius: '50%',
              padding: '2px 6px',
              fontSize: '12px',
              fontWeight: 'bold',
              minWidth: '18px',
              height: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1,
            }}
          >
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            right: '0',
            marginTop: '8px',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb',
            minWidth: '320px',
            maxWidth: '400px',
            zIndex: 1000,
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div style={{ 
            padding: '16px', 
            borderBottom: '1px solid #e5e7eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#111827' }}>
              Notifications
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: '4px',
                borderRadius: '4px',
                color: '#6b7280',
              }}
              aria-label="Close notifications"
            >
              <X size={16} />
            </button>
          </div>

          {/* Action Buttons */}
          {notifications.length > 0 && (
            <div style={{ 
              padding: '12px 16px', 
              borderBottom: '1px solid #e5e7eb',
              display: 'flex',
              gap: '8px'
            }}>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  style={{
                    background: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '6px 12px',
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <CheckCheck size={14} />
                  Mark all read
                </button>
              )}
              <button
                onClick={clearAll}
                style={{
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '6px 12px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Trash2 size={14} />
                Clear all
              </button>
            </div>
          )}

          {/* Notifications List */}
          <div style={{ maxHeight, overflowY: 'auto' }}>
            {notifications.length === 0 ? (
              <div style={{ 
                padding: '32px 16px', 
                textAlign: 'center', 
                color: '#6b7280' 
              }}>
                <Bell size={32} style={{ margin: '0 auto 8px', opacity: 0.5 }} />
                <p style={{ margin: 0, fontSize: '14px' }}>No notifications yet</p>
              </div>
            ) : (
              notifications.map((notification) => {
                const typeStyles = getTypeStyles(notification.type);
                
                return (
                  <div
                    key={notification.id}
                    style={{
                      padding: '12px 16px',
                      borderBottom: '1px solid #f3f4f6',
                      backgroundColor: notification.read ? 'white' : '#f9fafb',
                      cursor: 'pointer',
                      position: 'relative',
                    }}
                    onClick={() => !notification.read && markAsRead(notification.id)}
                  >
                    {/* Unread Indicator */}
                    {!notification.read && (
                      <div
                        style={{
                          position: 'absolute',
                          left: '8px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: '4px',
                          height: '4px',
                          borderRadius: '50%',
                          backgroundColor: typeStyles.borderColor,
                        }}
                      />
                    )}

                    <div style={{ marginLeft: notification.read ? '0' : '12px' }}>
                      {/* Type Badge */}
                      <div
                        style={{
                          display: 'inline-block',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          fontSize: '10px',
                          fontWeight: '600',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          ...typeStyles,
                          marginBottom: '4px',
                        }}
                      >
                        {notification.type}
                      </div>

                      {/* Content */}
                      <h4 style={{ 
                        margin: '0 0 4px 0', 
                        fontSize: '14px', 
                        fontWeight: notification.read ? '500' : '600',
                        color: '#111827'
                      }}>
                        {notification.title}
                      </h4>
                      
                      <p style={{ 
                        margin: '0 0 8px 0', 
                        fontSize: '13px', 
                        color: '#6b7280',
                        lineHeight: '1.4'
                      }}>
                        {notification.message}
                      </p>

                      {/* Footer */}
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between' 
                      }}>
                        <span style={{ 
                          fontSize: '11px', 
                          color: '#9ca3af' 
                        }}>
                          {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                        </span>

                        <div style={{ display: 'flex', gap: '4px' }}>
                          {!notification.read && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                markAsRead(notification.id);
                              }}
                              style={{
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '4px',
                                borderRadius: '4px',
                                color: '#6b7280',
                              }}
                              aria-label="Mark as read"
                            >
                              <Check size={12} />
                            </button>
                          )}
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removeNotification(notification.id);
                            }}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              cursor: 'pointer',
                              padding: '4px',
                              borderRadius: '4px',
                              color: '#6b7280',
                            }}
                            aria-label="Remove notification"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      </div>

                      {/* Action Button */}
                      {notification.action && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            notification.action!.onClick();
                          }}
                          style={{
                            marginTop: '8px',
                            background: typeStyles.borderColor,
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            padding: '6px 12px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            fontWeight: '500',
                          }}
                        >
                          {notification.action.label}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationInbox;
