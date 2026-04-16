"use client";

import { MapPin, Globe, CheckCircle, CreditCard } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    { icon: MapPin, step: "1", title: "Demandez", desc: "Exprimez vos envies : destinations, durée, budget. Notre IA analyse vos critères.", color: "bg-[#FDDDB6]" },
    { icon: Globe, step: "2", title: "Recevez", desc: "Une agence locale partenaire vous soumet une offre personnalisée et un devis.", color: "bg-[#B6E2D3]" },
    { icon: CheckCircle, step: "3", title: "Validez", desc: "Consultez chaque détail, ajustez si nécessaire, et acceptez en un clic.", color: "bg-[#F8C4B4]" },
    { icon: CreditCard, step: "4", title: "Payez", desc: "Réglez en toute sécurité via Stripe Checkout. Votre séjour est confirmé.", color: "bg-[#D5C4F7]" },
  ];

  return (
    <section id="comment-ca-marche" className="py-24 bg-white border-y border-[#F0E6DC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#3D3229] mb-4">Simple, transparent, sécurisé.</h2>
          <p className="text-[#8B7355] max-w-2xl text-lg font-light">De votre première idée au paiement final, chaque étape est pensée pour votre tranquillité.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10" data-aos="fade-up" data-aos-delay="100">
          {steps.map((s) => (
            <div key={s.step} className="group">
              <div className={`w-14 h-14 rounded-2xl ${s.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <s.icon className="w-6 h-6 text-[#3D3229]" />
              </div>
              <h3 className="text-lg font-semibold text-[#3D3229] mb-2">{s.step}. {s.title}</h3>
              <p className="text-[#8B7355] text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
