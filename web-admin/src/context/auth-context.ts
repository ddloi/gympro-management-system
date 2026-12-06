import { createContext, useContext } from 'react';
import { MOCK_TOKEN } from '../lib/api';

export interface User {
  id: number;
  username: string;
  email: string;
  roles: string[];
  token: string;
}

export interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isDemoMode: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function isDemoUser(user: User | null): boolean {
  return user?.token === MOCK_TOKEN;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
