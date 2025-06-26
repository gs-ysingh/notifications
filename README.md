# Notifications Platform

A comprehensive React TypeScript notifications platform with real-time updates, featuring toast notifications, notification inbox, and badge system.

![Notifications Platform](https://img.shields.io/badge/React-18+-blue.svg) ![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue.svg) ![Vite](https://img.shields.io/badge/Vite-5+-green.svg)

## Features

### 🔔 Real-time Notifications
- Instant notification updates with live state management
- Automatic badge count updates
- Real-time notification list synchronization

### 📬 Notification Inbox
- Persistent notification storage
- Read/unread state management
- Bulk operations (mark all as read, clear all)
- Individual notification actions
- Responsive dropdown interface
- Accessibility compliant with ARIA labels

### 🍞 Toast Notifications
- Temporary toast messages with smooth animations
- Auto-dismiss functionality with customizable duration
- Manual close option
- Position-aware animations
- Support for custom actions

### 🎨 Type-based Styling
- **Success** - Green theme with checkmark icon
- **Error** - Red theme with alert icon (persistent by default)
- **Warning** - Orange theme with warning icon
- **Info** - Blue theme with info icon

### 🔧 Advanced Features
- TypeScript for complete type safety
- Context-based state management
- Custom hooks for easy integration
- Responsive design for all screen sizes
- Smooth CSS animations and transitions
- Customizable notification duration
- Action buttons support
- Badge count limiting (99+ format)

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Project Structure

```
src/
├── components/
│   ├── NotificationBadge.tsx       # Badge with unread count
│   ├── NotificationInbox.tsx       # Dropdown inbox component
│   └── Toast.tsx                   # Toast notification component
├── context/
│   └── NotificationContext.tsx     # State management context
├── hooks/
│   └── useNotifications.ts         # Custom hook for notifications
├── types/
│   └── notifications.ts            # TypeScript type definitions
└── App.tsx                         # Main application with demo
```

## Usage

### Basic Setup

The app is already set up with the NotificationProvider. The demo shows all features working together.

### Adding Notifications

```tsx
const { addNotification } = useNotifications();

// Simple notification
addNotification({
  title: 'New Message',
  message: 'You have received a new message.',
  type: 'info'
});

// Notification with action
addNotification({
  title: 'Update Available',
  message: 'A new version of the app is available.',
  type: 'warning',
  action: {
    label: 'Update Now',
    onClick: () => {
      console.log('Updating...');
    }
  }
});
```

## Demo Features

The current demo includes:
- Interactive buttons for all notification types
- Real-time toast notifications
- Notification inbox with badge
- Statistics display
- Feature showcase

## Dependencies

- **React**: ^18.0.0
- **TypeScript**: ^5.0.0
- **lucide-react**: Icons
- **date-fns**: Date formatting
- **clsx**: Conditional class names

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
