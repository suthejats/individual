import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000'; // Flask AI service

export const api = {
  generateQuestions: async (topic: string) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/generate`, { topic });
      return response.data;
    } catch (error) {
      console.error('Error generating questions:', error);
      throw error;
    }
  },

  login: async (email: string, password: string) => {
    // Mock login - replace with actual API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          resolve({ user: { email, name: 'Student' }, token: 'mock-token' });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  },

  register: async (userData: any) => {
    // Mock registration - replace with actual API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve({ user: userData, message: 'Registration successful' });
      }, 1000);
    });
  },

  submitExam: async (answers: any) => {
    // Mock exam submission - replace with actual API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const score = Math.floor(Math.random() * 100);
        resolve({ score, total: 100, answers });
      }, 1000);
    });
  },
};
