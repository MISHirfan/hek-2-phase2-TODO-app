// frontend/src/services/api.js

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

class ApiService {
  constructor() {
    this.token = null;
  }

  setToken(token) {
    this.token = token;
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { 'Authorization': `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  // Authentication endpoints
  async login(credentials) {
    // This would be a real API call to your backend
    // For now, returning a mock response
    return { 
      user: { id: 'mock-user-id', email: credentials.email, name: 'Mock User' },
      token: 'mock-jwt-token'
    };
  }

  async register(userData) {
    // This would be a real API call to your backend
    // For now, returning a mock response
    return { 
      user: { id: 'mock-user-id', email: userData.email, name: userData.name },
      token: 'mock-jwt-token'
    };
  }

  // Task endpoints
  async getTasks(userId, filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    const queryString = queryParams ? `?${queryParams}` : '';
    return this.request(`/api/${userId}/tasks${queryString}`);
  }

  async createTask(userId, taskData) {
    return this.request(`/api/${userId}/tasks`, {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  }

  async getTask(userId, taskId) {
    return this.request(`/api/${userId}/tasks/${taskId}`);
  }

  async updateTask(userId, taskId, taskData) {
    return this.request(`/api/${userId}/tasks/${taskId}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
  }

  async deleteTask(userId, taskId) {
    return this.request(`/api/${userId}/tasks/${taskId}`, {
      method: 'DELETE',
    });
  }

  async toggleTaskCompletion(userId, taskId, completed) {
    return this.request(`/api/${userId}/tasks/${taskId}/complete`, {
      method: 'PATCH',
      body: JSON.stringify({ completed }),
    });
  }
}

export default new ApiService();