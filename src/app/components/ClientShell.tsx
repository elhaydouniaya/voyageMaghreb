"use client";

import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AuthModal from "./AuthModal";
import { useAuth } from "../context/AuthContext";

export default function ClientShell({ children }: { children: ReactNode }) {
  const { showAuth, defaultIsLogin, openLogin, openSignup, closeAuth } = useAuth();

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#3D3229] font-sans selection:bg-[#FDDDB6]/50">
      <Navbar onLogin={openLogin} onSignup={openSignup} />
      <AuthModal 
        show={showAuth} 
        onClose={closeAuth} 
        defaultIsLogin={defaultIsLogin} 
      />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}
