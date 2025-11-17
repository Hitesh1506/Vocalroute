// Notification Service for Browser and Email Alerts
class NotificationService {
  constructor() {
    this.permission = 'default';
    this.init();
  }

  async init() {
    if ('Notification' in window) {
      this.permission = await Notification.requestPermission();
    }
  }

  // Browser notification
  showBrowserNotification(title, options = {}) {
    if (this.permission === 'granted') {
      const notification = new Notification(title, {
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        ...options
      });
      
      notification.onclick = () => {
        window.focus();
        notification.close();
      };
      
      setTimeout(() => notification.close(), 10000);
      return notification;
    }
  }

  // Transport delay notification
  notifyDelay(transport, delay) {
    const title = `🚨 Transport Delayed`;
    const body = `${transport.name || transport.type} is delayed by ${delay}`;
    
    this.showBrowserNotification(title, {
      body,
      tag: 'delay',
      requireInteraction: true
    });
  }

  // Route available notification
  notifyRouteAvailable(route) {
    const title = `✅ Route Available`;
    const body = `${route.from} to ${route.to} route is now available`;
    
    this.showBrowserNotification(title, {
      body,
      tag: 'route-available'
    });
  }

  // Saved search update notification
  notifySavedSearchUpdate(search, updates) {
    const title = `🔄 Search Update`;
    const body = `Your saved search "${search}" has ${updates} new updates`;
    
    this.showBrowserNotification(title, {
      body,
      tag: 'search-update'
    });
  }

  // Email notification request
  async sendEmailNotification(type, data) {
    try {
      const response = await fetch('/api/notifications/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, data })
      });
      return response.ok;
    } catch (error) {
      console.error('Email notification failed:', error);
      return false;
    }
  }

  // Check notification permission
  async requestPermission() {
    if ('Notification' in window) {
      this.permission = await Notification.requestPermission();
      return this.permission === 'granted';
    }
    return false;
  }
}

export default new NotificationService();