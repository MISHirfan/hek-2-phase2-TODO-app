// frontend/src/services/auth.js

class AuthService {
  constructor() {
    this.token = null;
  }

  async login(credentials) {
    // In a real app, this would make an API call to your backend
    // For now, we'll simulate the authentication
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock response
      const response = {
        user: {
          id: 'mock-user-id',
          email: credentials.email,
          name: credentials.name || 'Mock User'
        },
        token: 'mock-jwt-token-for-demo'
      };
      
      // Store token in localStorage
      localStorage.setItem('token', response.token);
      this.token = response.token;
      
      return response;
    } catch (error) {
      throw new Error('Login failed. Please check your credentials.');
    }
  }

  async register(userData) {
    // In a real app, this would make an API call to your backend
    // For now, we'll simulate the registration
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock response
      const response = {
        user: {
          id: 'mock-user-id',
          email: userData.email,
          name: userData.name
        },
        token: 'mock-jwt-token-for-demo'
      };
      
      // Store token in localStorage
      localStorage.setItem('token', response.token);
      this.token = response.token;
      
      return response;
    } catch (error) {
      throw new Error('Registration failed. Please try again.');
    }
  }

  logout() {
    localStorage.removeItem('token');
    this.token = null;
  }

  isAuthenticated() {
    const token = localStorage.getItem('token');
    return !!token;
  }

  getToken() {
    return localStorage.getItem('token') || null;
  }

  setToken(token) {
    localStorage.setItem('token', token);
    this.token = token;
  }
}

export default new AuthService();