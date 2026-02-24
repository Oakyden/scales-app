import { Device, Alert } from '../types';

/**
 * Mock user service for development
 * Replace with real API calls in production
 */

interface User {
  id: string;
  email: string;
  name: string;
}

const mockUser: User = {
  id: 'user_001',
  email: 'demo@hibernaculum.io',
  name: 'Demo User',
};

export const userService = {
  getCurrentUser: async (): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockUser), 300);
    });
  },

  updateProfile: async (updates: Partial<User>): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ ...mockUser, ...updates }), 400);
    });
  },

  logout: async (): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('User logged out');
        resolve();
      }, 300);
    });
  },
};
