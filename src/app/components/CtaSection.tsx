"use client";

import { ArrowRight } from "lucide-react";

import { useAuth } from "../context/AuthContext";

export default function CtaSection() {
  const { openSignup } = useAuth();
  return (
    <section className="py-20 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-[#FDDDB6] via-[#F8C4B4] to-[#E8A87C] p-12 md:p-16 text-center relative overflow-hidden" data-aos="zoom-in">
        <div className="absolute top-[-50px] right-[-50px] w-[250px] h-[250px] rounded-full bg-white/10 blur-[60px] pointer-events-none" />

        <h2 className="text-3xl md:text-4xl font-semibold text-[#3D3229] mb-4 relative z-10">Prêt pour l&apos;aventure ?</h2>
        <p className="text-lg text-[#5B4132]/80 mb-8 max-w-xl mx-auto relative z-10">
          Créez votre compte et recevez des propositions de voyages personnalisées dans les 24h.
        </p>
        <button
          onClick={openSignup}
          className="relative z-10 px-8 py-4 bg-[#3D3229] text-white rounded-full font-semibold text-lg shadow-xl hover:bg-[#2A231C] transition-all flex items-center justify-center gap-3 mx-auto"
        >
          Créer mon compte gratuitement <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
