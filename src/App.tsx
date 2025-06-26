import React, { useState } from 'react';
import { NotificationProvider } from './context/NotificationContext';
import { useNotifications } from './hooks/useNotifications';
import NotificationInbox from './components/NotificationInbox';
import Toast from './components/ToastFixed';
import './App.css';

// Demo component that uses the notifications
const NotificationDemo: React.FC = () => {
  const { addNotification, state } = useNotifications();
  const [activeToasts, setActiveToasts] = useState<string[]>([]);

  const handleAddNotification = (type: 'success' | 'error' | 'warning' | 'info') => {
    const notification = {
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Notification`,
      message: `This is a ${type} notification with some sample content to demonstrate the notification system.`,
      type,
      autoHide: type !== 'error', // Errors stay until manually closed
      duration: type === 'warning' ? 8000 : 5000,
      action: type === 'info' ? {
        label: 'Learn More',
        onClick: () => alert('Action clicked!')
      } : undefined,
    };

    const notificationId = addNotification(notification);
    
    // Show as toast as well
    if (activeToasts.length < 3) { // Limit concurrent toasts
      setActiveToasts(prev => [...prev, notificationId]);
    }
  };

  const removeToast = (id: string) => {
    setActiveToasts(prev => prev.filter(toastId => toastId !== id));
  };

  const activeNotifications = state.notifications.filter(n => 
    activeToasts.includes(n.id)
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '32px',
        paddingBottom: '16px',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <div>
          <h1 style={{ margin: '0 0 8px 0', fontSize: '28px', color: '#111827' }}>
            Notifications Platform
          </h1>
          <p style={{ margin: 0, color: '#6b7280' }}>
            Real-time notification system with toast messages, inbox, and badges
          </p>
        </div>
        
        <NotificationInbox />
      </div>

      {/* Demo Controls */}
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ margin: '0 0 16px 0', fontSize: '20px', color: '#111827' }}>
          Try the Notifications
        </h2>
        
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={() => handleAddNotification('success')}
            style={{
              background: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '12px 24px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
          >
            Success Notification
          </button>
          
          <button
            onClick={() => handleAddNotification('error')}
            style={{
              background: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '12px 24px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
          >
            Error Notification
          </button>
          
          <button
            onClick={() => handleAddNotification('warning')}
            style={{
              background: '#f59e0b',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '12px 24px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
          >
            Warning Notification
          </button>
          
          <button
            onClick={() => handleAddNotification('info')}
            style={{
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '12px 24px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
          >
            Info Notification
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ margin: '0 0 16px 0', fontSize: '20px', color: '#111827' }}>
          Features
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '16px'
        }}>
          <div style={{
            padding: '20px',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            backgroundColor: '#f9fafb'
          }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#111827' }}>
              🔔 Real-time Notifications
            </h3>
            <p style={{ margin: 0, fontSize: '14px', color: '#6b7280' }}>
              Instant notifications with live updates and real-time badge counts
            </p>
          </div>
          
          <div style={{
            padding: '20px',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            backgroundColor: '#f9fafb'
          }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#111827' }}>
              📬 Notification Inbox
            </h3>
            <p style={{ margin: 0, fontSize: '14px', color: '#6b7280' }}>
              Persistent inbox with read/unread states, actions, and bulk operations
            </p>
          </div>
          
          <div style={{
            padding: '20px',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            backgroundColor: '#f9fafb'
          }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#111827' }}>
              🍞 Toast Messages
            </h3>
            <p style={{ margin: 0, fontSize: '14px', color: '#6b7280' }}>
              Temporary toast notifications with smooth animations and auto-dismiss
            </p>
          </div>
          
          <div style={{
            padding: '20px',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            backgroundColor: '#f9fafb'
          }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#111827' }}>
              🎨 Type-based Styling
            </h3>
            <p style={{ margin: 0, fontSize: '14px', color: '#6b7280' }}>
              Different colors and icons for success, error, warning, and info messages
            </p>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div style={{
        padding: '20px',
        backgroundColor: '#f3f4f6',
        borderRadius: '8px',
        border: '1px solid #d1d5db'
      }}>
        <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', color: '#111827' }}>
          Current Stats
        </h3>
        <div style={{ display: 'flex', gap: '24px', fontSize: '14px' }}>
          <span style={{ color: '#6b7280' }}>
            Total Notifications: <strong>{state.notifications.length}</strong>
          </span>
          <span style={{ color: '#6b7280' }}>
            Unread: <strong>{state.unreadCount}</strong>
          </span>
          <span style={{ color: '#6b7280' }}>
            Active Toasts: <strong>{activeToasts.length}</strong>
          </span>
        </div>
      </div>

      {/* Toast Container */}
      {activeNotifications.map((notification, index) => (
        <Toast
          key={notification.id}
          notification={notification}
          onClose={() => removeToast(notification.id)}
          index={index}
        />
      ))}
    </div>
  );
};

function App() {
  return (
    <NotificationProvider>
      <NotificationDemo />
    </NotificationProvider>
  );
}

export default App;
