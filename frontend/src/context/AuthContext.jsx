import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('uvms_token') || null);
  const [role, setRole] = useState(() => localStorage.getItem('uvms_role') || null);
  const [isFirstLogin, setIsFirstLogin] = useState(
    () => localStorage.getItem('uvms_first_login') === 'true'
  );
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('uvms_user');
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(true);

  // Hydrate auth state on mount
  useEffect(() => {
    const hydrateAuth = async () => {
      const storedToken = localStorage.getItem('uvms_token');
      const storedFirstLogin = localStorage.getItem('uvms_first_login') === 'true';

      if (storedToken) {
        try {
          const payload = JSON.parse(atob(storedToken.split('.')[1]));
          if (payload.exp && payload.exp * 1000 <= Date.now()) {
            await logout();
            setIsLoading(false);
            return;
          }
        } catch {
          await logout();
          setIsLoading(false);
          return;
        }

        if (!storedFirstLogin) {
          try {
            const res = await authService.getMe();
            const profile = res.data || res;
            if (profile) {
              setUser(profile);
              localStorage.setItem('uvms_user', JSON.stringify(profile));
              if (res.role) {
                setRole(res.role);
                localStorage.setItem('uvms_role', res.role);
              }
            }
          } catch {
            // Token invalid or expired
            await logout();
          }
        }
      }
      setIsLoading(false);
    };

    hydrateAuth();
  }, []);

  // Auto-logout when the 15-minute JWT expires
  useEffect(() => {
    if (!token) return;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      if (!payload.exp) return;

      const msUntilExpiry = payload.exp * 1000 - Date.now();
      if (msUntilExpiry <= 0) {
        logout();
        return;
      }

      const timer = setTimeout(() => {
        logout();
      }, msUntilExpiry);

      return () => clearTimeout(timer);
    } catch {
      logout();
    }
  }, [token]);

  const login = (authToken, authUser, authRole, firstLogin = false) => {
    if (authToken) localStorage.setItem('uvms_token', authToken);
    if (authRole) localStorage.setItem('uvms_role', authRole);
    if (authUser) localStorage.setItem('uvms_user', JSON.stringify(authUser));
    localStorage.setItem('uvms_first_login', String(Boolean(firstLogin)));

    setToken(authToken || null);
    setUser(authUser || null);
    setRole(authRole || null);
    setIsFirstLogin(Boolean(firstLogin));
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (err) {
      // Ignore network errors on logout to allow clean local reset
    } finally {
      localStorage.removeItem('uvms_token');
      localStorage.removeItem('uvms_role');
      localStorage.removeItem('uvms_user');
      localStorage.removeItem('uvms_first_login');

      setToken(null);
      setUser(null);
      setRole(null);
      setIsFirstLogin(false);
    }
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('uvms_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ token, user, role, isFirstLogin, isLoading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
