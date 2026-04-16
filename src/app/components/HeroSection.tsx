"use client";

import { Plane, ArrowRight } from "lucide-react";
import { useSession } from "next-auth/react";
import { useAuth } from "../context/AuthContext";

export default function HeroSection() {
  const { data: session } = useSession();
  const { openSignup } = useAuth();

  return (
    <section id="accueil" className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 px-6 lg:px-12 overflow-hidden">
      {/* Pastel background blobs */}
      <div className="absolute top-20 left-[-5%] w-[400px] h-[400px] rounded-full bg-[#FDDDB6]/30 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-[-5%] w-[400px] h-[400px] rounded-full bg-[#B6E2D3]/30 blur-[100px] pointer-events-none" />
      <div className="absolute top-[50%] left-[40%] w-[300px] h-[300px] rounded-full bg-[#F8C4B4]/20 blur-[80px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10" data-aos="fade-up">
        <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#F0E6DC] bg-white/70 backdrop-blur-sm text-[#8B7355] text-xs font-semibold uppercase tracking-[0.15em] mb-10 shadow-sm">
          <Plane className="w-4 h-4 text-[#E8A87C]" /> Pour les voyageurs européens
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-[#3D3229] mb-8 leading-[1.05]">
          Explorez le Maghreb,<br />
          <span className="font-light italic text-[#B89B7D]">comme jamais.</span>
        </h1>

        <p className="text-lg md:text-xl text-[#8B7355] max-w-2xl mx-auto mb-12 leading-relaxed font-light">
         Vivez l’aventure, nous réglons les détails. Au Maroc, en Algérie ou en Tunisie, profitez d&apos;un itinéraire sur-mesure conçu par des experts pour une sécurité totale.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {!session && (
            <button
              onClick={openSignup}
              className="px-8 py-4 bg-gradient-to-r from-[#E8A87C] to-[#D4836B] text-white rounded-full font-semibold text-lg shadow-lg shadow-[#E8A87C]/25 hover:shadow-xl hover:shadow-[#E8A87C]/30 transition-all flex items-center gap-3"
            >
              Commencer mon voyage <ArrowRight className="w-5 h-5" />
            </button>
          )}
          <a href="#comment-ca-marche" className="px-8 py-4 bg-white/60 backdrop-blur-sm border border-[#F0E6DC] text-[#5B4132] rounded-full font-semibold text-lg hover:bg-white/80 transition-all">
            Comment ça marche
          </a>
        </div>
      </div>
    </section>
  );
}
