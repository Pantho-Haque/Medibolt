import React from 'react';
import { useNavigate } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { useStores } from '../../stores/StoreContext.jsx';
import Notification from '../ui/Notification';

const AppLayout = observer(({ children, title, showNav = true }) => {
  const { authStore, uiStore } = useStores();
  const navigate = useNavigate();
  
  const handleLogout = () => {
    authStore.logout();
    navigate('/login');
  };
  
  const handleThemeToggle = () => {
    uiStore.toggleTheme();
  };
  
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Notification component */}
      <Notification />
      
      {showNav && (
        <nav className="bg-primary-600 shadow-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-xl font-bold text-white">MediBolt</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleThemeToggle}
                  className="rounded-md bg-primary-700 p-2 text-white hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
                  aria-label="Toggle dark mode"
                >
                  {uiStore.theme === 'dark' ? (
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  )}
                </button>
                {authStore.isAuthenticated && (
                  <button
                    onClick={handleLogout}
                    className="rounded-md bg-primary-700 px-3 py-2 text-sm font-medium text-white hover:bg-primary-800"
                  >
                    Logout
                  </button>
                )}
              </div>
            </div>
          </div>
        </nav>
      )}
      
      {/* Main content */}
      <main>
        <div className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
          {title && (
            <header className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
            </header>
          )}
          {children}
        </div>
      </main>
    </div>
  );
});

export default AppLayout;
