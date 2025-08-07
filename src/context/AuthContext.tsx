
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Role = 'Admin' | 'Guest';

interface AuthContextType {
  role: Role;
  setRole: (role: Role) => void;
  login: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>('Guest');

   useEffect(() => {
    const storedRole = localStorage.getItem('userRole') as Role;
    if (storedRole) {
      setRole(storedRole);
    }
  }, []);

  const login = (newRole: Role) => {
    localStorage.setItem('userRole', newRole);
    setRole(newRole);
  };

  const logout = () => {
    localStorage.removeItem('userRole');
    setRole('Guest');
  };

  return (
    <AuthContext.Provider value={{ role, setRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
