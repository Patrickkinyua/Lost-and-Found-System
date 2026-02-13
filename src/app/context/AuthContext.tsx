import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../lib/api';
import { User } from '../types';
import { toast } from 'sonner';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, pass: string) => {
    try {
      const { data } = await api.post('/auth/login', { email, password: pass });
      if (data.success) {
        localStorage.setItem('token', data.token); // The API might return it as 'token' or inside user? Prompt says: "Server returns JWT token in response"
        // Prompt login response example doesn't explicitly show 'token' field in JSON, but says "Server returns JWT token in response & sets httpOnly cookie"
        // Wait, "Include token in Authorization header". "Example (JavaScript/Fetch) ... Bearer ${token}".
        // The API Guide Login Response example:
        // { success: true, message: "Login successful", user: { ... } }
        // It doesn't explicitly show the token in the response body example, but the "JWT Token Flow" says "Server returns JWT token in response".
        // Often it's `data.token`. Let's assume `data.token` based on the usage example `localStorage.setItem('token', data.token)`.
        
        localStorage.setItem('token', data.token || ''); 
        localStorage.setItem('user', JSON.stringify(data.user));
        setUser(data.user);
        toast.success('Welcome back!');
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Login failed');
      throw error;
    }
  };

  const register = async (name: string, email: string, pass: string) => {
    try {
      const { data } = await api.post('/auth/register', { name, email, password: pass });
      if (data.success) {
        // Auto login after register if the API provides token, otherwise ask to login
        // The prompt Register Response example contains user but no token explicitly shown. 
        // Usually, users need to login after register or token is provided. 
        // Let's assume we need to login or if token is present, use it.
        if (data.token) {
             localStorage.setItem('token', data.token);
             localStorage.setItem('user', JSON.stringify(data.user));
             setUser(data.user);
        } else {
            toast.success('Registration successful! Please login.');
        }
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Registration failed');
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    toast.success('Logged out');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
