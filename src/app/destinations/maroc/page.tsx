"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ArrowLeft, MapPin, Calendar, Camera, Info, Compass } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useAuth } from "../../context/AuthContext";

const PLACES = [
  {
    id: "chefchaouen",
    title: "Chefchaouen",
    subtitle: "La Perle Bleue du Rif",
    description: "Nichée dans les montagnes du Rif, Chefchaouen est célèbre pour ses ruelles peintes de toutes les nuances de bleu. Une atmosphère paisible et hors du temps vous y attend.",
    image: "/images/destinations/maroc/chefchaouen.png",
    tags: ["Culture", "Photographie"]
  },
  {
    id: "casablanca",
    title: "Casablanca",
    subtitle: "Métropole Moderne",
    description: "Cœur économique du Maroc, Casablanca mêle modernisme et tradition. Sa majestueuse Mosquée Hassan II, bâtie sur l'océan, est un chef-d'œuvre architectural incontournable.",
    image: "/images/destinations/maroc/casablanca.png",
    tags: ["Architecture", "Océan"]
  },
  {
    id: "sahara",
    title: "Le Sahara (Merzouga)",
    subtitle: "Dunes du Grand Sud",
    description: "Vivez l'immensité du désert. Une traversée à dos de dromadaire au coucher du soleil pour rejoindre un bivouac sous les étoiles est une expérience qui change une vie.",
    image: "/images/destinations/maroc/sahara.png",
    tags: ["Aventure", "Désert"]
  },
  {
    id: "legzira",
    title: "Legzira",
    subtitle: "Les Arches Naturelles",
    description: "Située entre Mirleft et Sidi Ifni, la plage de Legzira est connue pour ses arches de pierre rouge sculptées par l'océan. Un spectacle naturel brut et puissant.",
    image: "/images/destinations/maroc/legzira.png",
    tags: ["Nature", "Plage"]
  },
  {
    id: "essaouira",
    title: "Essaouira",
    subtitle: "Cité des Alizés",
    description: "Ancien port de Mogador, Essaouira séduit par ses remparts, ses ateliers d'ébénisterie et son ambiance de bord de mer relaxante. Parfait pour les amateurs de fruits de mer et de surf.",
    image: "/images/destinations/maroc/essaouira.png",
    tags: ["Gastronomie", "Histoire"]
  }
];

export default function MarocPage() {
  const { data: session } = useSession();
  const { openSignup } = useAuth();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    window.scrollTo(0, 0);
  }, []);

  const handleCtaClick = () => {
    if (session) {
      // Si l'utilisateur est connecté, faire défiler vers les lieux incontournables
      const element = document.getElementById("lieux-incontournables");
      element?.scrollIntoView({ behavior: "smooth" });
    } else {
      openSignup();
    }
  };

  return (
    <div className="bg-[#FFF9F5]">
      {/* Hero Header */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden pt-20">
        <Image 
          src="/images/destinations/maroc/sahara.png" 
          alt="Désert du Sahara" 
          fill 
          className="object-cover brightness-75 transition-transform duration-1000 scale-105 hover:scale-100"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3D3229]/60 via-transparent to-[#FFF9F5]" />
        
        <div className="relative z-10 text-center px-6" data-aos="zoom-out">
          <Link href="/#destinations" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors text-sm font-medium">
            <ArrowLeft className="w-4 h-4" /> Retour aux destinations
          </Link>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold text-white mb-4 tracking-tight drop-shadow-lg">
            Maroc
          </h1>
          <p className="text-xl md:text-2xl text-[#FDDDB6] font-light italic tracking-wide max-w-2xl mx-auto drop-shadow-md">
            Le Royaume des contrastes et de l&apos;hospitalité légendaire.
          </p>
        </div>
      </section>

      {/* Discovery Content */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
            <div data-aos="fade-right">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#FDDDB6] text-[#5B4132] text-xs font-bold uppercase tracking-widest mb-6 shadow-sm border border-[#E8A87C]/20">
                Pourquoi le Maroc ?
              </span>
              <h2 className="text-4xl md:text-5xl font-semibold text-[#3D3229] mb-8 leading-tight">
                Une terre d&apos;émotions <br />
                <span className="text-[#B89B7D] font-light">à chaque coin de rue.</span>
              </h2>
              <p className="text-[#8B7355] text-lg leading-relaxed mb-8 font-light">
                Du tumulte vibrant des souks de Marrakech au silence absolu des dunes de Merzouga, le Maroc est un voyage sensoriel permanent. Explorez des médinas millénaires, savourez une gastronomie raffinée et laissez-vous emporter par la chaleur de ses habitants.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#F0E6DC] flex items-center justify-center text-[#E8A87C]">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-[#5B4132]">Idéal : Octobre à Mai</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#F0E6DC] flex items-center justify-center text-[#E8A87C]">
                    <Compass className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-[#5B4132]">Circuit conseillé : 10j+</span>
                </div>
              </div>
            </div>
            
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white/50" data-aos="fade-left">
              <Image 
                src="/images/destinations/maroc/chefchaouen.png" 
                alt="Chefchaouen" 
                fill 
                className="object-cover"
              />
            </div>
          </div>

          <div id="lieux-incontournables" className="mb-16">
            <h3 className="text-2xl font-semibold text-[#3D3229] mb-12 flex items-center gap-3">
              <Camera className="w-6 h-6 text-[#D4836B]" /> Lieux Incontournables
            </h3>
            
            <div className="space-y-32">
              {PLACES.map((place, index) => (
                <div 
                  key={place.id} 
                  className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center`}
                  data-aos={index % 2 === 1 ? "fade-left" : "fade-right"}
                >
                  <div className="w-full lg:w-3/5">
                    <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-xl border border-[#F0E6DC] group">
                      <Image 
                        src={place.image} 
                        alt={place.title} 
                        fill 
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-bottom p-10">
                         <div className="mt-auto">
                            <span className="text-white/70 text-sm font-medium uppercase tracking-widest">{place.subtitle}</span>
                         </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="w-full lg:w-2/5">
                    <div className="flex gap-2 mb-6">
                      {place.tags.map(tag => (
                        <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 border border-[#F0E6DC] rounded text-[#8B7355]">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h4 className="text-3xl font-semibold text-[#3D3229] mb-4">{place.title}</h4>
                    <p className="text-[#8B7355] leading-relaxed mb-8 font-light italic">
                      &quot;{place.description}&quot;
                    </p>
                    <div className="flex items-center gap-4 text-xs font-semibold text-[#E8A87C] uppercase tracking-widest cursor-pointer hover:gap-6 transition-all">
                      Savoir plus sur cet itinéraire <ArrowLeft className="w-4 h-4 rotate-180" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gastronomy Section */}
      <section className="py-24 bg-[#FDF1E7] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl transition-transform duration-700 hover:scale-[1.02]" data-aos="fade-right">
              <Image 
                src="/images/destinations/maroc/tea.png" 
                alt="Thé à la menthe marocain" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="order-1 lg:order-2" data-aos="fade-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#B6E2D3] text-[#3D3229] text-xs font-bold uppercase tracking-widest mb-6 shadow-sm border border-[#A8D8C8]/30">
                Gastronomie & Art de vivre
              </span>
              <h2 className="text-4xl md:text-5xl font-semibold text-[#3D3229] mb-8 leading-tight">
                Une Escapade <br />
                <span className="text-[#D4836B]">Gourmande.</span>
              </h2>
              <p className="text-[#8B7355] text-lg leading-relaxed mb-8 font-light">
                La cuisine marocaine est un voyage en soi, où les épices racontent des siècles de commerce et de tradition. Du tajine fondant au couscous généreux, chaque plat est une célébration du goût.
              </p>
              
              <div className="p-8 bg-white/60 backdrop-blur-md rounded-3xl border border-[#F0E6DC] shadow-sm">
                <h4 className="font-semibold text-[#3D3229] mb-4 flex items-center gap-3">
                  <span className="text-2xl">🍵</span> Le Rituel d&apos;Atay
                </h4>
                <p className="text-[#8B7355] text-sm leading-relaxed font-light italic">
                  &quot;Le thé à la menthe est bien plus qu&apos;une boisson au Maroc ; c&apos;est le symbole ultime de l&apos;hospitalité et du partage. Préparé avec soin, il est servi à toute heure pour accueillir l&apos;étranger comme un ami.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center" data-aos="zoom-in">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#F0E6DC] bg-[#FFF9F5] text-[#8B7355] text-xs font-semibold uppercase tracking-[0.15em] mb-8 shadow-sm">
             <MapPin className="w-4 h-4 text-[#E8A87C]" /> Prévoyez votre séjour
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#3D3229] mb-8 leading-tight">
            Prêt à découvrir les secrets <br /> du <span className="text-[#D4836B]">Royaume du Maroc ?</span>
          </h2>
          <p className="text-lg text-[#8B7355] mb-12 max-w-2xl mx-auto font-light">
            Nos agents locaux partenaires conçoivent pour vous un itinéraire qui dépasse vos attentes, avec toute la sécurité et le confort que vous méritez.
          </p>
          <button 
            onClick={handleCtaClick}
            className="px-10 py-5 bg-[#3D3229] text-white rounded-full font-semibold text-lg hover:bg-[#2A231C] shadow-2xl transition-all hover:scale-105"
          >
            {session ? "Cliquer pour découvrir plus" : "Commencer mon voyage sur-mesure"}
          </button>
        </div>
      </section>
    </div>
  );
}
