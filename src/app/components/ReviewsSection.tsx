"use client";

import { Star, Quote, MapPin, MessageSquarePlus, X, Shield, Send, CheckCircle } from "lucide-react";
import { useState } from "react";

export interface Review {
  name: string;
  city: string;
  destination: string;
  rating: number;
  text: string;
  color: string;
  date: string;
  service?: string;
}

const STATIC_REVIEWS: Review[] = [
  {
    name: "Sophie L.",
    city: "Paris, France",
    destination: "Marrakech, Maroc",
    rating: 5,
    text: "Une expérience incroyable ! L'agence locale nous a fait découvrir des riads cachés et des souks authentiques. Le paiement sécurisé m'a mise en confiance dès le départ.",
    color: "from-[#FDDDB6] to-[#F8C4B4]",
    date: "Mars 2026",
  },
  {
    name: "Marc D.",
    city: "Bruxelles, Belgique",
    destination: "Alger & Tassili, Algérie",
    rating: 5,
    text: "Le Tassili n'Ajjer est à couper le souffle. La plateforme a tout organisé de A à Z. Je recommande vivement à tous les amateurs de grands espaces.",
    color: "from-[#B6E2D3] to-[#A8D8C8]",
    date: "Février 2026",
  },
  {
    name: "Elena K.",
    city: "Munich, Allemagne",
    destination: "Sidi Bou Saïd, Tunisie",
    rating: 4,
    text: "Sidi Bou Saïd est un vrai bijou. L'agence partenaire était très professionnelle. Seul petit bémol : j'aurais aimé plus d'options de restauration dans l'offre.",
    color: "from-[#D5C4F7] to-[#C4B0F0]",
    date: "Janvier 2026",
  },
];

const GRADIENT_COLORS = [
  "from-[#FDDDB6] to-[#F8C4B4]",
  "from-[#B6E2D3] to-[#A8D8C8]",
  "from-[#D5C4F7] to-[#C4B0F0]",
  "from-[#F8C4B4] to-[#E8A87C]",
];

function ReviewCard({ review, isNew }: { review: Review; isNew?: boolean }) {
  return (
    <div className={`relative bg-[#FFF9F5] rounded-2xl p-8 border ${isNew ? "border-[#E8A87C]/30 ring-1 ring-[#E8A87C]/10" : "border-[#F0E6DC]"} hover:shadow-lg hover:shadow-[#3D3229]/5 transition-all duration-300 flex flex-col`}>
      {isNew && (
        <div className="absolute top-4 right-4">
          <span className="px-2 py-0.5 bg-[#B6E2D3] text-[#3D3229] text-[10px] font-bold uppercase tracking-wider rounded-full">Nouveau</span>
        </div>
      )}
      <Quote className="w-8 h-8 text-[#F0E6DC] mb-4" />
      <p className="text-[#5B4132] text-sm leading-relaxed flex-1 mb-6">&ldquo;{review.text}&rdquo;</p>
      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, j) => (
          <Star key={j} className={`w-4 h-4 ${j < review.rating ? "text-[#E8A87C] fill-[#E8A87C]" : "text-[#F0E6DC]"}`} />
        ))}
      </div>
      {review.service && <p className="text-xs text-[#8B7355] mb-3">Service : {review.service}</p>}
      <div className="mb-5">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r ${review.color} text-[#3D3229] text-xs font-semibold`}>
          <MapPin className="w-3 h-3" /> {review.destination}
        </span>
      </div>
      <div className="flex items-center gap-3 pt-5 border-t border-[#F0E6DC]">
        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center flex-shrink-0`}>
          <span className="text-sm font-bold text-[#3D3229]">{review.name.charAt(0)}</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-[#3D3229]">{review.name}</p>
          <p className="text-xs text-[#8B7355]">{review.city} · {review.date}</p>
        </div>
      </div>
    </div>
  );
}

function ReviewModal({ show, onClose, onSubmit }: { show: boolean; onClose: () => void; onSubmit: (review: Review) => void }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [dest, setDest] = useState("");
  const [service, setService] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = () => {
    if (!text || !dest || rating === 0) return;
    const now = new Date();
    const months = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
    onSubmit({
      name: "Vous",
      city: "Votre ville",
      destination: dest,
      rating,
      text,
      color: GRADIENT_COLORS[Math.floor(Math.random() * GRADIENT_COLORS.length)],
      date: `${months[now.getMonth()]} ${now.getFullYear()}`,
      service,
    });
    setSuccess(true);
    setTimeout(() => {
      onClose();
      setRating(0); setHover(0); setText(""); setDest(""); setService(""); setSuccess(false);
    }, 1500);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-[#3D3229]/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg mx-4 bg-white rounded-3xl shadow-2xl shadow-[#3D3229]/10 border border-[#F0E6DC] overflow-hidden">
        <button onClick={onClose} className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-[#FFF0E6] transition-colors text-[#8B7355] z-10">
          <X className="w-5 h-5" />
        </button>
        <div className="h-2 bg-gradient-to-r from-[#FDDDB6] via-[#B6E2D3] to-[#D5C4F7]" />

        {success ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-[#B6E2D3] flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-[#3D3229]" />
            </div>
            <h3 className="text-2xl font-semibold text-[#3D3229] mb-2">Merci pour votre avis !</h3>
            <p className="text-[#8B7355]">Votre retour nous aide à améliorer nos services.</p>
          </div>
        ) : (
          <div className="p-8">
            <h2 className="text-2xl font-semibold text-[#3D3229] mb-1">Partagez votre expérience</h2>
            <p className="text-sm text-[#8B7355] mb-7">Votre avis aide les futurs voyageurs à faire leur choix.</p>

            <div className="space-y-5">
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-3">
                  <Star className="w-3.5 h-3.5" /> Votre note
                </label>
                <div className="flex items-center gap-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <button key={i} type="button" onMouseEnter={() => setHover(i + 1)} onMouseLeave={() => setHover(0)} onClick={() => setRating(i + 1)} className="transition-transform hover:scale-125">
                      <Star className={`w-7 h-7 transition-colors ${i < (hover || rating) ? "text-[#E8A87C] fill-[#E8A87C]" : "text-[#F0E6DC]"}`} />
                    </button>
                  ))}
                  {rating > 0 && <span className="ml-2 text-sm text-[#8B7355] font-medium">{rating}/5</span>}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-2">
                  <MapPin className="w-3.5 h-3.5" /> Destination visitée
                </label>
                <select value={dest} onChange={(e) => setDest(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-[#F0E6DC] bg-[#FFF9F5] text-[#3D3229] focus:outline-none focus:ring-2 focus:ring-[#FDDDB6] focus:border-transparent transition-all">
                  <option value="">Sélectionnez une destination</option>
                  <optgroup label="Maroc">
                    <option>Marrakech, Maroc</option>
                    <option>Fès, Maroc</option>
                    <option>Chefchaouen, Maroc</option>
                    <option>Essaouira, Maroc</option>
                    <option>Désert du Sahara, Maroc</option>
                  </optgroup>
                  <optgroup label="Algérie">
                    <option>Alger, Algérie</option>
                    <option>Tassili n&apos;Ajjer, Algérie</option>
                    <option>Constantine, Algérie</option>
                    <option>Oran, Algérie</option>
                  </optgroup>
                  <optgroup label="Tunisie">
                    <option>Sidi Bou Saïd, Tunisie</option>
                    <option>Djerba, Tunisie</option>
                    <option>Carthage, Tunisie</option>
                    <option>Tozeur, Tunisie</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-2">
                  <Shield className="w-3.5 h-3.5" /> Service évalué
                </label>
                <select value={service} onChange={(e) => setService(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-[#F0E6DC] bg-[#FFF9F5] text-[#3D3229] focus:outline-none focus:ring-2 focus:ring-[#FDDDB6] focus:border-transparent transition-all">
                  <option value="">Sélectionnez (optionnel)</option>
                  <option>Hébergement</option>
                  <option>Transport</option>
                  <option>Guide touristique</option>
                  <option>Restauration</option>
                  <option>Excursion / Activité</option>
                  <option>Service global</option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-2">
                  <Quote className="w-3.5 h-3.5" /> Votre avis
                </label>
                <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Racontez votre expérience de voyage..." rows={4} className="w-full px-4 py-3 rounded-xl border border-[#F0E6DC] bg-[#FFF9F5] text-[#3D3229] placeholder:text-[#C4A882] focus:outline-none focus:ring-2 focus:ring-[#FDDDB6] focus:border-transparent transition-all resize-none" />
              </div>

              <button onClick={handleSubmit} disabled={!text || !dest || rating === 0} className="w-full py-3.5 bg-gradient-to-r from-[#E8A87C] to-[#D4836B] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#E8A87C]/30 transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none">
                <Send className="w-4 h-4" /> Publier mon avis
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  const [showModal, setShowModal] = useState(false);
  const [userReviews, setUserReviews] = useState<Review[]>([]);

  const handleNewReview = (review: Review) => {
    setUserReviews((prev) => [review, ...prev]);
  };

  return (
    <>
      <section id="avis" className="py-24 bg-white border-y border-[#F0E6DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6" data-aos="fade-up">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#3D3229] mb-4">Ce que disent nos voyageurs.</h2>
              <p className="text-[#8B7355] text-lg font-light max-w-xl">Des expériences authentiques partagées par ceux qui ont découvert le Maghreb avec nous.</p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#E8A87C] to-[#D4836B] text-white rounded-full font-semibold text-sm shadow-md shadow-[#E8A87C]/20 hover:shadow-lg hover:shadow-[#E8A87C]/30 transition-all flex-shrink-0"
            >
              <MessageSquarePlus className="w-4 h-4" /> Laisser un avis
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="100">
            {userReviews.map((review, i) => (
              <ReviewCard key={`user-${i}`} review={review} isNew />
            ))}
            {STATIC_REVIEWS.map((review, i) => (
              <ReviewCard key={`static-${i}`} review={review} />
            ))}
          </div>
        </div>
      </section>

      <ReviewModal show={showModal} onClose={() => setShowModal(false)} onSubmit={handleNewReview} />
    </>
  );
}
