"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface AuthContextType {
  showAuth: boolean;
  defaultIsLogin: boolean;
  openLogin: () => void;
  openSignup: () => void;
  closeAuth: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [showAuth, setShowAuth] = useState(false);
  const [defaultIsLogin, setDefaultIsLogin] = useState(true);

  const openLogin = () => {
    setDefaultIsLogin(true);
    setShowAuth(true);
  };

  const openSignup = () => {
    setDefaultIsLogin(false);
    setShowAuth(true);
  };

  const closeAuth = () => {
    setShowAuth(false);
  };

  return (
    <AuthContext.Provider
      value={{ showAuth, defaultIsLogin, openLogin, openSignup, closeAuth }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
