import React from 'react';
import { observer } from 'mobx-react-lite';
import { useStores } from '../../stores/StoreContext.jsx';

const Notification = observer(() => {
  const { uiStore } = useStores();
  const { notifications } = uiStore;

  if (!notifications || notifications.length === 0) return null;

  // Show only the most recent notification
  const notification = notifications[notifications.length - 1];

  const bgColorClass = notification.type === 'success' 
    ? 'bg-green-50 dark:bg-green-900' 
    : notification.type === 'error' 
      ? 'bg-red-50 dark:bg-red-900' 
      : 'bg-blue-50 dark:bg-blue-900';
  
  const textColorClass = notification.type === 'success' 
    ? 'text-green-800 dark:text-green-100' 
    : notification.type === 'error' 
      ? 'text-red-800 dark:text-red-100' 
      : 'text-blue-800 dark:text-blue-100';
  
  const iconColorClass = notification.type === 'success' 
    ? 'text-green-400 dark:text-green-300' 
    : notification.type === 'error' 
      ? 'text-red-400 dark:text-red-300' 
      : 'text-blue-400 dark:text-blue-300';

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md">
      <div className={`rounded-md p-4 shadow-lg ${bgColorClass}`}>
        <div className="flex">
          <div className="flex-shrink-0">
            {notification.type === 'success' ? (
              <svg className={`h-5 w-5 ${iconColorClass}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            ) : notification.type === 'error' ? (
              <svg className={`h-5 w-5 ${iconColorClass}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className={`h-5 w-5 ${iconColorClass}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          <div className="ml-3">
            <p className={`text-sm font-medium ${textColorClass}`}>{notification.message}</p>
          </div>
          <div className="ml-auto pl-3">
            <div className="-mx-1.5 -my-1.5">
              <button
                onClick={() => uiStore.removeNotification(notification.id)}
                className={`inline-flex rounded-md p-1.5 ${iconColorClass} hover:bg-green-100 dark:hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 focus:ring-offset-green-50`}
              >
                <span className="sr-only">Dismiss</span>
                <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Notification;
