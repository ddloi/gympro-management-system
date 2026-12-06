import axios from 'axios';

const rawApiUrl = import.meta.env.VITE_API_URL?.trim() || 'http://localhost:8080';

export const API_BASE_URL = rawApiUrl.replace(/\/+$/, '');
export const MOCK_TOKEN = 'mock-token';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function setAuthToken(token: string | null): void {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
    delete axios.defaults.headers.common['Authorization'];
  }
}
