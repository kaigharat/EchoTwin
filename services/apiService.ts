import axios, { AxiosInstance } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://localhost:5000/api'; // Change this to your Flask server URL

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include JWT token
    this.api.interceptors.request.use(
      async (config) => {
        const token = await AsyncStorage.getItem('access_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor to handle token refresh
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          // Token expired, clear storage and redirect to login
          await AsyncStorage.removeItem('access_token');
          await AsyncStorage.removeItem('user');
          // You might want to navigate to login screen here
        }
        return Promise.reject(error);
      }
    );
  }

  // Authentication methods
  async register(email: string, password: string, displayName?: string) {
    const response = await this.api.post('/auth/register', {
      email,
      password,
      displayName,
    });
    const { access_token, user } = response.data;
    await AsyncStorage.setItem('access_token', access_token);
    await AsyncStorage.setItem('user', JSON.stringify(user));
    return { access_token, user };
  }

  async login(email: string, password: string) {
    const response = await this.api.post('/auth/login', {
      email,
      password,
    });
    const { access_token, user } = response.data;
    await AsyncStorage.setItem('access_token', access_token);
    await AsyncStorage.setItem('user', JSON.stringify(user));
    return { access_token, user };
  }

  async logout() {
    await AsyncStorage.removeItem('access_token');
    await AsyncStorage.removeItem('user');
  }

  // User Profile methods
  async getUserProfile() {
    const response = await this.api.get('/users/profile');
    return response.data;
  }

  async updateUserProfile(updates: { displayName?: string }) {
    const response = await this.api.put('/users/profile', updates);
    const user = response.data;
    await AsyncStorage.setItem('user', JSON.stringify(user));
    return user;
  }

  // Summary methods
  async saveSummary(summary: {
    title: string;
    date: string;
    duration?: string;
    participants: string[];
    highlights: string[];
    actionItems: string[];
    keyInsights: string[];
    sentiment?: string;
  }) {
    const response = await this.api.post('/summaries', summary);
    return response.data;
  }

  async getUserSummaries(limit?: number) {
    const response = await this.api.get('/summaries');
    return response.data;
  }

  async getSummary(summaryId: string) {
    const response = await this.api.get(`/summaries/${summaryId}`);
    return response.data;
  }

  // Recording methods
  async saveAudioRecording(recording: {
    title: string;
    duration?: number;
    transcript?: string;
    status?: string;
  }) {
    const response = await this.api.post('/recordings', recording);
    return response.data;
  }

  async getUserRecordings(limit?: number) {
    const response = await this.api.get('/recordings');
    return response.data;
  }

  async getRecording(recordingId: string) {
    const response = await this.api.get(`/recordings/${recordingId}`);
    return response.data;
  }

  async updateRecording(recordingId: string, updates: { status?: string; transcript?: string }) {
    const response = await this.api.put(`/recordings/${recordingId}`, updates);
    return response.data;
  }

  async uploadAudioFile(recordingId: string, fileUri: string) {
    const formData = new FormData();

    // Get file info
    const fileName = fileUri.split('/').pop() || 'recording.m4a';
    const fileType = fileName.endsWith('.m4a') ? 'audio/m4a' : 'audio/mp4';

    formData.append('file', {
      uri: fileUri,
      name: fileName,
      type: fileType,
    } as any);

    const response = await this.api.post(`/recordings/${recordingId}/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  }

  // Analytics methods
  async getUserAnalytics() {
    const response = await this.api.get('/analytics');
    return response.data;
  }

  // Helper methods
  async getStoredUser() {
    const userStr = await AsyncStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  async getStoredToken() {
    return await AsyncStorage.getItem('access_token');
  }

  async isAuthenticated() {
    const token = await this.getStoredToken();
    return !!token;
  }
}

export const apiService = new ApiService();

// Type definitions to match the original Firestore service
export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  createdAt: string;
  lastLogin: string;
  totalRecordings: number;
  totalSummaries: number;
}

export interface Summary {
  id: string;
  userId: string;
  title: string;
  date: string;
  duration: string;
  participants: string[];
  highlights: string[];
  actionItems: string[];
  keyInsights: string[];
  sentiment: string;
  createdAt: string;
}

export interface AudioRecording {
  id: string;
  userId: string;
  title: string;
  duration: number;
  fileUrl?: string;
  filePath?: string;
  transcript?: string;
  createdAt: string;
  status: 'recording' | 'completed' | 'processing' | 'error';
}

export interface AnalyticsData {
  userId: string;
  totalRecordings: number;
  totalSummaries: number;
  activityData: { x: string; y: number }[];
  wordFrequency: { text: string; size: number }[];
  recordingTypes: { x: string; y: number }[];
  weeklyTrend: { x: string; y: number }[];
}
