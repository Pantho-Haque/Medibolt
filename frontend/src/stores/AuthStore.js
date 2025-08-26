import { makeAutoObservable } from 'mobx';
import requestDriver from '../utils/requestDriver';

class AuthStore {
  user = null;
  isAuthenticated = false;
  loading = false;
  error = null;
  role = null;

  constructor() {
    makeAutoObservable(this);
    this.checkAuthStatus();
  }

  setUser(user) {
    this.user = user;
    this.isAuthenticated = !!user;
  }

  setLoading(status) {
    this.loading = status;
  }

  setError(error) {
    this.error = error;
  }

  setRole(role) {
    this.role = role;
  }

  get isLoggedIn() {
    return this.isAuthenticated;
  }

  async login(email, password, type) {
    this.setLoading(true);
    this.setError(null);
    
    try {
      const response = await requestDriver({
        base: 'backend',
        route: '/api/v1/auth/login',
        method: 'POST',
        data: { email, password, type }
      });

      if (response.success) {
        const { token, user,type } = response.data.data;
        localStorage.setItem('authToken', token);
        this.setUser(user);
        this.setRole(type);
        return { success: true };
      } else {
        this.setError(response.message || 'Login failed');
        return { success: false, message: response.message };
      }
    } catch (error) {
      this.setError(error.message);
      return { success: false, message: error.message };
    } finally {
      this.setLoading(false);
    }
  }

  async register(userData) {
    this.setLoading(true);
    this.setError(null);
    
    try {
      const response = await requestDriver({
        base: 'backend',
        route: '/auth/signup',
        method: 'POST',
        data: userData
      });

      if (response.success) {
        return { success: true };
      } else {
        this.setError(response.message || 'Registration failed');
        return { success: false, message: response.message };
      }
    } catch (error) {
      this.setError(error.message);
      return { success: false, message: error.message };
    } finally {
      this.setLoading(false);
    }
  }

  async logout() {
    localStorage.removeItem('authToken');
    this.setUser(null);
  }

  async checkAuthStatus() {
    const token = localStorage.getItem('authToken');
    
    if (!token) {
      this.setUser(null);
      return;
    }
    
    this.setLoading(true);
    
    try {
      const response = await requestDriver({
        base: 'backend',
        route: '/api/v1/auth/profile',
        method: 'GET'
      });

      if (response.success) {
        this.setUser(response.data.data);
        this.setRole(response.data.data.type);
      } else {
        localStorage.removeItem('authToken');
        this.setUser(null);
      }
    } catch (error) {
      console.log(error);
      localStorage.removeItem('authToken');
      this.setUser(null);
    } finally {
      this.setLoading(false);
    }
  }
}

export default new AuthStore();
