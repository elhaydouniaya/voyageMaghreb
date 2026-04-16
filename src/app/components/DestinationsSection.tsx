"use client";

import { MapPin } from "lucide-react";
import Link from "next/link";

export default function DestinationsSection() {
  const destinations = [
    { country: "Maroc", color: "from-[#FDDDB6] to-[#F8C4B4]", desc: "Médinas, désert du Sahara, Atlas et côtes atlantiques." },
    { country: "Algérie", color: "from-[#B6E2D3] to-[#A8D8C8]", desc: "Tassili, Casbah d'Alger, plages méditerranéennes." },
    { country: "Tunisie", color: "from-[#F8C4B4] to-[#E8A87C]", desc: "Sidi Bou Saïd, Carthage, îles de Djerba." },
  ];

  return (
    <section id="destinations" className="py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#3D3229] mb-4">Trois pays, mille merveilles.</h2>
          <p className="text-[#8B7355] text-lg font-light max-w-xl mx-auto">Chaque destination offre une expérience unique. Découvrez ce qui vous attend.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="100">
          {destinations.map((d) => {
            const Content = (
              <div key={d.country} className="group rounded-2xl bg-white border border-[#F0E6DC] p-8 hover:shadow-xl hover:shadow-[#3D3229]/5 transition-all duration-300 hover:-translate-y-1 h-full">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${d.color} flex items-center justify-center mb-6`}>
                  <MapPin className="w-6 h-6 text-[#5B4132]" />
                </div>
                <h3 className="text-xl font-semibold text-[#3D3229] mb-3">{d.country}</h3>
                <p className="text-[#8B7355] text-sm leading-relaxed">{d.desc}</p>
              </div>
            );

            if (d.country === "Maroc") {
              return (
                <Link href="/destinations/maroc" key={d.country}>
                  {Content}
                </Link>
              );
            }
            return Content;
          })}
        </div>
      </div>
    </section>
  );
}
