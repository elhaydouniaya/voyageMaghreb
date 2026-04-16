"use client";

import { Shield, Plane, CheckCircle, Globe } from "lucide-react";

export default function TrustSection() {
  return (
    <section id="avantages" className="py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 lg:gap-24">
        <div className="w-full md:w-1/2" data-aos="fade-right">
          <h3 className="text-3xl font-semibold text-[#3D3229] mb-6">Fiabilité et sécurité avant tout.</h3>
          <p className="text-[#8B7355] text-lg leading-relaxed font-light mb-8">
            Dans cette première version, vous réglez directement notre plateforme. Une fois le paiement confirmé par Stripe, notre équipe gère la relation avec l&apos;agence pour garantir votre séjour.
          </p>
          <ul className="space-y-5">
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FDDDB6] flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-[#5B4132]" />
              </div>
              <div>
                <h4 className="font-semibold text-[#3D3229]">Paiement centralisé</h4>
                <p className="text-sm text-[#8B7355] mt-0.5">Stripe Checkout protège vos données bancaires.</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#B6E2D3] flex items-center justify-center flex-shrink-0">
                <Plane className="w-5 h-5 text-[#3D3229]" />
              </div>
              <div>
                <h4 className="font-semibold text-[#3D3229]">Agences vérifiées</h4>
                <p className="text-sm text-[#8B7355] mt-0.5">Chaque agence est auditée pour un standard européen.</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#D5C4F7] flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-[#3D3229]" />
              </div>
              <div>
                <h4 className="font-semibold text-[#3D3229]">Suivi complet</h4>
                <p className="text-sm text-[#8B7355] mt-0.5">Chaque étape est tracée. Vous savez toujours où en est votre dossier.</p>
              </div>
            </li>
          </ul>
        </div>
        <div className="w-full md:w-1/2" data-aos="fade-left">
          <div className="rounded-3xl bg-gradient-to-br from-[#FDDDB6]/40 via-[#F8C4B4]/30 to-[#B6E2D3]/40 p-12 aspect-[4/3] flex items-center justify-center border border-[#F0E6DC]">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-white/80 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#E8A87C]/10">
                <Globe className="w-10 h-10 text-[#D4836B]" />
              </div>
              <p className="text-[#5B4132] font-semibold text-lg">Votre voyage, notre priorité</p>
              <p className="text-[#8B7355] text-sm mt-2">100% sécurisé · 100% sur-mesure</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
