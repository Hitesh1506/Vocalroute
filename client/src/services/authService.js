// Authentication Service
class AuthService {
  constructor() {
    this.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    this.token = localStorage.getItem('token');
  }

  // Register user
  async register(userData) {
    try {
      const response = await fetch(`${this.baseURL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      
      const data = await response.json();
      if (data.token) {
        this.token = data.token;
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      return data;
    } catch (error) {
      throw new Error('Registration failed');
    }
  }

  // Login user
  async login(credentials) {
    try {
      const response = await fetch(`${this.baseURL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      
      const data = await response.json();
      if (data.token) {
        this.token = data.token;
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      return data;
    } catch (error) {
      throw new Error('Login failed');
    }
  }

  // Google OAuth login
  googleLogin() {
    window.location.href = `${this.baseURL}/api/auth/google`;
  }

  // Get user profile
  async getProfile() {
    if (!this.token) return null;
    
    try {
      const response = await fetch(`${this.baseURL}/api/auth/profile`, {
        headers: { 'Authorization': `Bearer ${this.token}` }
      });
      return await response.json();
    } catch (error) {
      return null;
    }
  }

  // Update preferences
  async updatePreferences(preferences) {
    if (!this.token) return null;
    
    try {
      const response = await fetch(`${this.baseURL}/api/auth/preferences`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.token}`
        },
        body: JSON.stringify(preferences)
      });
      return await response.json();
    } catch (error) {
      return null;
    }
  }

  // Logout
  logout() {
    this.token = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.token;
  }

  // Get current user
  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}

export default new AuthService();