import axios from 'axios';
import { Platform } from 'react-native';
import type { MenuItem } from '../types/menu';

// Android emulator uses 10.0.2.2 for the host Mac.
// For a real phone, set EXPO_PUBLIC_API_URL in .env.
export const API_URL =
  process.env.EXPO_PUBLIC_API_URL ||
  (Platform.OS === 'android'
    ? 'http://10.0.2.2:3000'
    : 'http://localhost:3000');

export const api = axios.create({
  baseURL: API_URL,
  timeout: 8000,
});

export async function getMenu(): Promise<MenuItem[]> {
  const response = await api.get<MenuItem[]>('/menu');
  if (!Array.isArray(response.data)) {
    throw new Error('Invalid menu response');
  }
  return response.data;
}
