"use client";

import { Plane } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#F0E6DC] py-12 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FDDDB6] to-[#F8C4B4] flex items-center justify-center">
            <Plane className="w-4 h-4 text-[#5B4132]" />
          </div>
          <span className="font-semibold tracking-wide text-[#3D3229]">
            Maghreb<span className="font-light text-[#B89B7D]">Voyage</span>
          </span>
        </div>
        <div className="flex gap-8 text-sm text-[#8B7355] font-medium">
          <Link href="#" className="hover:text-[#3D3229] transition-colors">Mentions légales</Link>
          <Link href="#" className="hover:text-[#3D3229] transition-colors">Confidentialité</Link>
          <Link href="#" className="hover:text-[#3D3229] transition-colors">Contact</Link>
        </div>
        <p className="text-[#B89B7D] text-sm">© 2026 MaghrebVoyage.</p>
      </div>
    </footer>
  );
}
