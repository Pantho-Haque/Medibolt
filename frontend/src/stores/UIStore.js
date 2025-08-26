import { makeAutoObservable } from 'mobx';

class UIStore {
  theme = localStorage.getItem('theme') || 'light';
  notifications = [];
  notificationId = 0;
  loading = false;

  constructor() {
    makeAutoObservable(this);
    this.applyTheme();
  }

  setLoading(status) {
    this.loading = status;
  }

  toggleTheme() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', this.theme);
    this.applyTheme();
  }

  applyTheme() {
    if (this.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  addNotification(message, type = 'info', timeout = 5000) {
    const id = this.notificationId++;
    const notification = { id, message, type, timestamp: Date.now() };
    this.notifications.push(notification);
    
    if (timeout > 0) {
      setTimeout(() => this.removeNotification(id), timeout);
    }
    
    return id;
  }

  removeNotification(id) {
    this.notifications = this.notifications.filter(n => n.id !== id);
  }
}

export default new UIStore();
