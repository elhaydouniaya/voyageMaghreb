"use client";

import { X, Mail, Lock, User, ArrowRight, Calendar, Globe, MapPinned, Heart, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { signIn } from "next-auth/react";

interface AuthModalProps {
  show: boolean;
  onClose: () => void;
  defaultIsLogin: boolean;
}

export default function AuthModal({ show, onClose, defaultIsLogin }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(defaultIsLogin);
  const [signupStep, setSignupStep] = useState(1);
  
  // Form State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Sync with parent when modal is opened or the requested mode changes
  useEffect(() => {
    if (show) {
      setIsLogin(defaultIsLogin);
      setSignupStep(1);
    }
  }, [show, defaultIsLogin]);

  if (!show) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError(res.error);
      } else {
        onClose();
      }
    } catch (err: any) {
      setError("Une erreur s'est produite lors de la connexion.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name: `${firstName} ${lastName}`.trim(), 
          email, 
          password 
        }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || "Erreur lors de l'inscription");
      }
      
      // Auto login after register
      await signIn("credentials", {
        redirect: false,
        email,
        password,
      });
      
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-[#3D3229]/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md mx-4 bg-white rounded-3xl shadow-2xl shadow-[#3D3229]/10 border border-[#F0E6DC] overflow-hidden">
        <button onClick={onClose} className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-[#FFF0E6] transition-colors text-[#8B7355]">
          <X className="w-5 h-5" />
        </button>

        <div className="h-2 bg-gradient-to-r from-[#FDDDB6] via-[#F8C4B4] to-[#B6E2D3]" />

        <div className="p-8">
          <h2 className="text-2xl font-semibold text-[#3D3229] mb-1">
            {isLogin ? "Bon retour !" : (signupStep === 1 ? "Créez votre compte" : "Parlez-nous de vous")}
          </h2>
          <p className="text-sm text-[#8B7355] mb-7">
            {isLogin
              ? "Connectez-vous pour accéder à vos voyages."
              : (signupStep === 1
                ? "Quelques informations de base pour commencer."
                : "Ces détails nous aident à vous suggérer des voyages parfaits.")}
          </p>

          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={isLogin ? handleLogin : handleRegister}>
            {isLogin ? (
              <>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-2">
                    <Mail className="w-3.5 h-3.5" /> Email
                  </label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="vous@exemple.com" className="w-full px-4 py-3 rounded-xl border border-[#F0E6DC] bg-[#FFF9F5] text-[#3D3229] placeholder:text-[#C4A882] focus:outline-none focus:ring-2 focus:ring-[#FDDDB6] focus:border-transparent transition-all" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest">
                      <Lock className="w-3.5 h-3.5" /> Mot de passe
                    </label>
                    <a href="#" className="text-xs text-[#B89B7D] hover:text-[#5B4132] transition-colors">Oublié ?</a>
                  </div>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" className="w-full px-4 py-3 rounded-xl border border-[#F0E6DC] bg-[#FFF9F5] text-[#3D3229] placeholder:text-[#C4A882] focus:outline-none focus:ring-2 focus:ring-[#FDDDB6] focus:border-transparent transition-all" />
                </div>
                <button type="submit" disabled={isLoading} className="w-full py-3.5 bg-gradient-to-r from-[#E8A87C] to-[#D4836B] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#E8A87C]/30 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-70">
                  {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Se connecter"} <ArrowRight className="w-4 h-4" />
                </button>
              </>
            ) : signupStep === 1 ? (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-2">
                      <User className="w-3.5 h-3.5" /> Prénom
                    </label>
                    <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required placeholder="Jean" className="w-full px-4 py-3 rounded-xl border border-[#F0E6DC] bg-[#FFF9F5] text-[#3D3229] placeholder:text-[#C4A882] focus:outline-none focus:ring-2 focus:ring-[#FDDDB6] focus:border-transparent transition-all" />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-2">
                      <User className="w-3.5 h-3.5" /> Nom
                    </label>
                    <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required placeholder="Dupont" className="w-full px-4 py-3 rounded-xl border border-[#F0E6DC] bg-[#FFF9F5] text-[#3D3229] placeholder:text-[#C4A882] focus:outline-none focus:ring-2 focus:ring-[#FDDDB6] focus:border-transparent transition-all" />
                  </div>
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-2">
                    <Mail className="w-3.5 h-3.5" /> Email
                  </label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="vous@exemple.com" className="w-full px-4 py-3 rounded-xl border border-[#F0E6DC] bg-[#FFF9F5] text-[#3D3229] placeholder:text-[#C4A882] focus:outline-none focus:ring-2 focus:ring-[#FDDDB6] focus:border-transparent transition-all" />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-2">
                    <Lock className="w-3.5 h-3.5" /> Mot de passe
                  </label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Min. 8 caractères" className="w-full px-4 py-3 rounded-xl border border-[#F0E6DC] bg-[#FFF9F5] text-[#3D3229] placeholder:text-[#C4A882] focus:outline-none focus:ring-2 focus:ring-[#FDDDB6] focus:border-transparent transition-all" />
                </div>
                <button type="button" onClick={() => setSignupStep(2)} className="w-full py-3.5 bg-gradient-to-r from-[#E8A87C] to-[#D4836B] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#E8A87C]/30 transition-all flex items-center justify-center gap-2 mt-2">
                  Continuer <ArrowRight className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-2">
                    <Calendar className="w-3.5 h-3.5" /> Date de naissance
                  </label>
                  <input type="date" className="w-full px-4 py-3 rounded-xl border border-[#F0E6DC] bg-[#FFF9F5] text-[#3D3229] focus:outline-none focus:ring-2 focus:ring-[#FDDDB6] focus:border-transparent transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-2">
                      <Globe className="w-3.5 h-3.5" /> Pays
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl border border-[#F0E6DC] bg-[#FFF9F5] text-[#3D3229] focus:outline-none focus:ring-2 focus:ring-[#FDDDB6] focus:border-transparent transition-all">
                      <option value="">Sélectionnez</option>
                      <option>France</option>
                      <option>Belgique</option>
                      <option>Suisse</option>
                      <option>Allemagne</option>
                      <option>Espagne</option>
                      <option>Italie</option>
                      <option>Pays-Bas</option>
                      <option>Royaume-Uni</option>
                      <option>Autre</option>
                    </select>
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-2">
                      <MapPinned className="w-3.5 h-3.5" /> Ville
                    </label>
                    <input type="text" placeholder="Paris" className="w-full px-4 py-3 rounded-xl border border-[#F0E6DC] bg-[#FFF9F5] text-[#3D3229] placeholder:text-[#C4A882] focus:outline-none focus:ring-2 focus:ring-[#FDDDB6] focus:border-transparent transition-all" />
                  </div>
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4132] uppercase tracking-widest mb-2">
                    <Heart className="w-3.5 h-3.5" /> Centres d&apos;intérêt
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Plage", "Culture", "Désert", "Gastronomie", "Randonnée", "Histoire", "Shopping", "Détente"].map((tag) => (
                      <label key={tag} className="cursor-pointer">
                        <input type="checkbox" className="peer hidden" />
                        <span className="inline-block px-3.5 py-1.5 text-xs font-medium rounded-full border border-[#F0E6DC] bg-[#FFF9F5] text-[#8B7355] peer-checked:bg-[#FDDDB6] peer-checked:text-[#5B4132] peer-checked:border-[#E8A87C] transition-all hover:border-[#FDDDB6]">
                          {tag}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 mt-2">
                  <button type="button" onClick={() => setSignupStep(1)} className="w-1/3 py-3.5 border border-[#F0E6DC] text-[#5B4132] rounded-xl font-medium hover:bg-[#FFF0E6] transition-all">
                    Retour
                  </button>
                  <button type="submit" disabled={isLoading} className="w-2/3 py-3.5 bg-gradient-to-r from-[#E8A87C] to-[#D4836B] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#E8A87C]/30 transition-all flex items-center justify-center gap-2 disabled:opacity-70">
                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Créer mon compte"} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </form>

          <div className="mt-6 pt-6 border-t border-[#F0E6DC] text-center text-sm text-[#8B7355]">
            {isLogin ? "Pas encore de compte ?" : "Déjà un compte ?"}
            <button
              onClick={() => { setIsLogin(!isLogin); setSignupStep(1); }}
              className="ml-2 font-semibold text-[#D4836B] hover:text-[#C0705A] transition-colors"
            >
              {isLogin ? "S'inscrire" : "Se connecter"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
