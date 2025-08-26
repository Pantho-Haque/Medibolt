import React, { createContext, useContext } from 'react';
import AuthStore from './AuthStore';
import UIStore from './UIStore';

// Create contexts
const AuthStoreContext = createContext(null);
const UIStoreContext = createContext(null);

// Custom hooks for using stores
export const useAuthStore = () => useContext(AuthStoreContext);
export const useUIStore = () => useContext(UIStoreContext);

// Combined hook for accessing all stores
export const useStores = () => ({
  authStore: useAuthStore(),
  uiStore: useUIStore()
});

// Provider component
export const StoreProvider = ({ children }) => {
  return (
    <AuthStoreContext.Provider value={AuthStore}>
      <UIStoreContext.Provider value={UIStore}>
        {children}
      </UIStoreContext.Provider>
    </AuthStoreContext.Provider>
  );
};
