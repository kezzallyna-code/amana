"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Briefcase, Eye, EyeOff, Phone, Mail, Lock, ChevronDown, MapPin, Globe } from "lucide-react";
import { authService } from "@/services/auth";

type Role = "investisseur" | "porteur" | null;

export default function InscriptionPage() {
  const [role, setRole] = useState<Role>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

  const [pays, setPays] = useState("");
  const [wilaya, setWilaya] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    if (!role) {
      setErrorMsg("Veuillez sélectionner un type de compte (Investisseur ou Porteur de Projet).");
      return;
    }
    
    const formData = new FormData(e.currentTarget);
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirm-password") as string;
    
    if (password !== confirmPassword) {
      setErrorMsg("Les mots de passe ne correspondent pas.");
      return;
    }

    const newUser = await authService.registerUser({
      role: role === "investisseur" ? "investor" : "project_owner",
      nom: `${formData.get("prenom")} ${formData.get("nom")}`,
      email: formData.get("email") as string,
      pays,
      wilaya
    });

    if (newUser.role === "investor") {
      router.push('/dashboard');
    } else {
      router.push('/tarifs');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Logo Bar */}
      <div className="px-8 py-5 flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo-green.png" alt="Amanaa Invest Logo" className="h-8 w-auto" />
          <span className="font-bold text-lg text-primary tracking-tight">Amanaa Invest</span>
        </Link>
      </div>

      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Left Panel - Form */}
        <div className="flex-1 px-8 md:px-16 py-10 flex flex-col justify-start max-w-xl mx-auto w-full lg:mx-0">
          {/* Role Selection */}
          <div className="mb-8">
            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* Investisseur Card */}
              <div
                id="role-investisseur"
                onClick={() => setRole("investisseur")}
                className={`relative rounded-xl border-2 p-5 text-left transition-all cursor-pointer ${
                  role === "investisseur"
                    ? "border-primary bg-primary/5 shadow-md"
                    : "border-gray-200 bg-white hover:border-primary/40"
                }`}
              >
                {role === "investisseur" && (
                  <div className="absolute top-3 right-3 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-primary text-sm mb-1">Investisseur</h3>
                <p className="text-xs text-gray-500">Je souhaite investir dans des projets et suivre mes investissements.</p>
                <div className="mt-4 w-full bg-primary text-white text-xs font-semibold py-2 rounded-md text-center">
                  S'inscrire comme Investisseur
                </div>
              </div>

              {/* Porteur de Projet Card */}
              <div
                id="role-porteur"
                onClick={() => setRole("porteur")}
                className={`relative rounded-xl border-2 p-5 text-left transition-all cursor-pointer ${
                  role === "porteur"
                    ? "border-secondary bg-secondary/5 shadow-md"
                    : "border-gray-200 bg-white hover:border-secondary/40"
                }`}
              >
                {role === "porteur" && (
                  <div className="absolute top-3 right-3 w-5 h-5 bg-secondary rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center mb-3">
                  <Briefcase className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-bold text-primary text-sm mb-1">Porteur de Projet</h3>
                <p className="text-xs text-gray-500">Je souhaite proposer un projet et rechercher des investisseurs.</p>
                <div className="mt-4 w-full border border-primary text-primary text-xs font-semibold py-2 rounded-md hover:bg-primary hover:text-white transition-colors text-center">
                  S'inscrire comme Porteur de Projet
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <h1 className="text-2xl font-bold text-primary mb-1">Créer votre compte</h1>
          <p className="text-gray-500 text-sm mb-6">Rejoignez l'élite des investisseurs et bâtissez votre avenir financier.</p>

          <form onSubmit={handleSignup} className="space-y-4">
            {errorMsg && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-semibold border border-red-100">
                {errorMsg}
              </div>
            )}
            
            {/* First + Last name */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="prenom" className="block text-xs font-semibold text-gray-600 mb-1">Prénom</label>
                <input
                  id="prenom"
                  name="prenom"
                  type="text"
                  required
                  placeholder="Ex. Jean"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
              </div>
              <div>
                <label htmlFor="nom" className="block text-xs font-semibold text-gray-600 mb-1">Nom</label>
                <input
                  id="nom"
                  name="nom"
                  type="text"
                  required
                  placeholder="Ex. Dupont"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-gray-600 mb-1">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="votre@email.com"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
              />
            </div>

            {/* Téléphone */}
            <div>
              <label htmlFor="telephone" className="block text-xs font-semibold text-gray-600 mb-1">Téléphone</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="telephone"
                  name="telephone"
                  type="tel"
                  required
                  placeholder="+213 0 00 00 00 00"
                  className="w-full border border-gray-200 rounded-lg pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
              </div>
            </div>

            {/* Pays & Wilaya */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="pays" className="block text-xs font-semibold text-gray-600 mb-1">Pays</label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="pays"
                    name="pays"
                    type="text"
                    required
                    placeholder="Ex. Algérie"
                    value={pays}
                    onChange={(e) => setPays(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="wilaya" className="block text-xs font-semibold text-gray-600 mb-1">Wilaya / Région</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="wilaya"
                    name="wilaya"
                    type="text"
                    required
                    placeholder="Ex. Alger"
                    value={wilaya}
                    onChange={(e) => setWilaya(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                  />
                </div>
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-gray-600 mb-1">Mot de passe</label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 pr-11 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirm-password" className="block text-xs font-semibold text-gray-600 mb-1">Confirmation mot de passe</label>
              <div className="relative">
                <input
                  id="confirm-password"
                  name="confirm-password"
                  type={showConfirm ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 pr-11 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
                >
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Type de compte (Readonly if clicked from card) */}
            <div>
              <label htmlFor="type-compte" className="block text-xs font-semibold text-gray-600 mb-1">Type de compte</label>
              <div className="relative">
                <select
                  id="type-compte"
                  value={role || ""}
                  onChange={(e) => setRole(e.target.value as Role)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition appearance-none bg-white"
                >
                  <option value="">Sélectionnez un type</option>
                  <option value="investisseur">Investisseur</option>
                  <option value="porteur">Porteur de Projet</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="mt-0.5 w-4 h-4 accent-primary rounded"
              />
              <label htmlFor="terms" className="text-xs text-gray-500 leading-relaxed">
                Je certifie avoir lu et accepté les{" "}
                <Link href="/centre-aide" className="text-primary underline hover:text-secondary">conditions d'utilisation</Link>{" "}
                et la{" "}
                <Link href="/centre-aide" className="text-primary underline hover:text-secondary">politique de confidentialité</Link>{" "}
                d'Amanaa Invest.
              </label>
            </div>

            <button
              id="submit-inscription"
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors mt-2"
            >
              S'inscrire
            </button>

            <p className="text-center text-xs text-gray-500">
              Déjà un compte ?{" "}
              <Link href="/connexion" className="text-primary font-semibold hover:text-secondary transition-colors">
                Se connecter
              </Link>
            </p>
          </form>
        </div>

        {/* Right Panel - Decorative */}
        <div className="hidden lg:flex flex-1 relative bg-primary min-h-[600px] items-end justify-center overflow-hidden">
          <Image
            src="/auth_side.png"
            alt="Unlock your financial future"
            fill
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>

          {/* Overlay Content */}
          <div className="relative z-10 p-10 text-white text-center mb-10 max-w-sm">
            <h2 className="text-2xl font-bold mb-4">L'excellence au service de votre patrimoine</h2>
            <ul className="space-y-3 text-sm text-gray-200 text-left">
              {["Investissement sécurisé", "Revenus transparents", "Accès à des projets premium"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-secondary/30 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            {/* Avatars */}
            <div className="flex items-center gap-2 mt-6 justify-center">
              <div className="flex -space-x-2">
                {["bg-yellow-400", "bg-green-400", "bg-blue-400"].map((c, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full border-2 border-white ${c} flex items-center justify-center text-xs text-white font-bold`}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span className="text-xs text-gray-300">Rejoignez 1,200+ investisseurs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
