"use client";

import { Plane, LogOut } from "lucide-react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

interface NavbarProps {
  onLogin: () => void;
  onSignup: () => void;
}

export default function Navbar({ onLogin, onSignup }: NavbarProps) {
  const { data: session } = useSession();

  return (
    <nav className="fixed top-0 inset-x-0 h-20 z-50 bg-white/70 backdrop-blur-xl border-b border-[#F0E6DC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-full flex items-center justify-between">
        <Link href="/#accueil" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FDDDB6] to-[#F8C4B4] flex items-center justify-center group-hover:scale-105 transition-transform">
            <Plane className="w-5 h-5 text-[#5B4132]" />
          </div>
          <span className="text-lg font-semibold tracking-wide text-[#3D3229]">
            Maghreb<span className="font-light text-[#B89B7D]">Voyage</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#8B7355]">
          <Link href="/#comment-ca-marche" className="hover:text-[#3D3229] transition-colors">Comment ça marche</Link>
          <Link href="/#destinations" className="hover:text-[#3D3229] transition-colors">Destinations</Link>
          <Link href="/#avis" className="hover:text-[#3D3229] transition-colors">Avis</Link>
          <Link href="/#avantages" className="hover:text-[#3D3229] transition-colors">Avantages</Link>
        </div>

        <div className="flex items-center gap-3">
          {session ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-[#5B4132]">
                Bonjour, {session.user?.name || "Voyageur"}
              </span>
              <button
                onClick={() => signOut()}
                className="p-2 text-[#8B7355] hover:text-[#D4836B] hover:bg-[#FFF9F5] rounded-full transition-colors"
                title="Se déconnecter"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={onLogin}
                className="px-5 py-2 text-sm font-medium text-[#5B4132] hover:text-[#3D3229] transition-colors"
              >
                Connexion
              </button>
              <button
                onClick={onSignup}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#E8A87C] to-[#D4836B] hover:from-[#D4836B] hover:to-[#C0705A] rounded-full transition-all shadow-md shadow-[#E8A87C]/20"
              >
                Créer un compte
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
