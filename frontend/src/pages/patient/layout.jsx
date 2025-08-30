import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { useStores } from '../../stores/StoreContext.jsx';

const PatientLayout = observer(({ children }) => {
  const { authStore, uiStore } = useStores();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = authStore;

  const handleLogout = () => {
    authStore.logout();
    navigate('/login');
  };

  const handleThemeToggle = () => {
    uiStore.toggleTheme();
  };

  const navigationItems = [
    { path: '/patient/dashboard', label: 'Dashboard', icon: '🏠' },
    { path: '/patient/medical-records', label: 'Medical Records', icon: '📁' },
    { path: '/patient/prescriptions', label: 'Prescriptions', icon: '💊' },
    // { path: '/patient/diagnostics', label: 'Diagnostics Reports', icon: '🔬' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                MediBolt Patient Portal
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Welcome, {user?.name}
              </span>
              {/* <button
                onClick={handleThemeToggle}
                className="p-2 rounded-md text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                {uiStore.theme === 'dark' ? '☀️' : '🌙'}
              </button> */}
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
              <a href="/dashboard" className="rounded-md bg-primary-600 px-4 py-2 text-white shadow hover:bg-primary-700">Back to Home</a>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-gray-800 shadow-sm min-h-screen">
          <nav className="mt-8">
            <div className="px-4 space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                    location.pathname === item.path
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
});

export default PatientLayout;
