import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { Message, CreateMessagePayload, GetMessagesQuery } from './types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';
const CHAT_TOKEN = import.meta.env.VITE_CHAT_TOKEN || 'super-secret-doodle-token';

// Create axios instance with default config
const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${CHAT_TOKEN}`,
  },
});

export const messagesAPI = {
  /**
   * Fetch messages with optional pagination
   */
  async getMessages(params?: GetMessagesQuery): Promise<Message[]> {
    try {
      const response = await apiClient.get<Message[]>('/messages', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching messages:', error);
      throw error;
    }
  },

  /**
   * Create a new message
   */
  async createMessage(payload: CreateMessagePayload): Promise<Message> {
    try {
      const response = await apiClient.post<Message>('/messages', payload);
      return response.data;
    } catch (error) {
      console.error('Error creating message:', error);
      throw error;
    }
  },
};

export default messagesAPI;
