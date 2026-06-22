"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, Shield } from "lucide-react";

export default function ConnexionPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
      setErrorMsg("Veuillez remplir tous les champs.");
      return;
    }

    // Demo login logic
    localStorage.setItem('isAuthenticated', 'true');
    router.push('/dashboard');
  };

  const handleGoogleLogin = () => {
    localStorage.setItem('isAuthenticated', 'true');
    router.push('/dashboard');
  };

  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    alert("Un lien de réinitialisation vous a été envoyé par email (Demo).");
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Panel - Form */}
      <div className="flex-1 bg-white flex flex-col justify-between px-8 md:px-16 py-10 max-w-xl mx-auto w-full lg:mx-0">
        {/* Logo */}
        <div>
          <Link href="/" className="flex items-center gap-2 mb-10">
            <img src="/logo-green.png" alt="Amanaa Invest Logo" className="h-8 w-auto" />
            <span className="font-bold text-lg text-primary tracking-tight">Amanaa Invest</span>
          </Link>

          <h1 className="text-2xl font-bold text-primary mb-2">Bienvenue sur Amanaa Invest</h1>
          <p className="text-gray-500 text-sm mb-8">
            Accédez à votre portefeuille et gérez vos investissements éthiques en toute sécurité.
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            {errorMsg && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-semibold border border-red-100">
                {errorMsg}
              </div>
            )}

            {/* Email */}
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-gray-600 mb-2">
                Adresse Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  required
                  placeholder="nom@exemple.dz"
                  className="w-full border border-gray-200 rounded-lg pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="login-password" className="block text-xs font-semibold text-gray-600 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-lg pl-11 pr-11 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  id="remember-me"
                  type="checkbox"
                  className="w-4 h-4 accent-primary rounded"
                />
                <span className="text-xs text-gray-600">Se souvenir de moi</span>
              </label>
              <button onClick={handleForgotPassword} className="text-xs font-semibold text-secondary hover:text-secondary-hover transition-colors">
                Mot de passe oublié ?
              </button>
            </div>

            {/* Submit */}
            <button
              id="submit-connexion"
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Se connecter
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-xs text-gray-400 uppercase tracking-wider">OU</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            {/* Google */}
            <button
              id="google-signin"
              type="button"
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 border border-gray-200 rounded-lg py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {/* Google Icon */}
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continuer avec Google
            </button>

            <p className="text-center text-xs text-gray-500 pt-2">
              Vous n'avez pas encore de compte ?{" "}
              <Link href="/inscription" className="text-primary font-semibold hover:text-secondary transition-colors">
                Créer un compte
              </Link>
            </p>
          </form>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-400 text-center mt-8">
          © 2024 Amanaa Invest. Conforme aux régulations financières algériennes.
        </p>
      </div>

      {/* Right Panel - Decorative */}
      <div className="hidden lg:flex flex-1 relative bg-primary items-center justify-center overflow-hidden">
        <Image
          src="/login_side.png"
          alt="Green luxury background"
          fill
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-primary/50"></div>

        {/* Center Card */}
        <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-10 max-w-sm mx-8 text-center shadow-2xl">
          {/* Shield icon */}
          <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-secondary" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Prospérité Éthique</h2>
          <p className="text-gray-300 text-sm mb-8">
            Investissez votre capital (DZD) selon les principes de la finance islamique avec une transparence totale.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 border-t border-white/20 pt-6">
            <div>
              <div className="text-xl font-bold text-white">15k+</div>
              <div className="text-xs text-gray-300 mt-1">Investisseurs</div>
            </div>
            <div className="border-x border-white/20">
              <div className="text-xl font-bold text-white">100%</div>
              <div className="text-xs text-gray-300 mt-1">Charia-Compliant</div>
            </div>
            <div>
              <div className="text-xl font-bold text-white">4.9/5</div>
              <div className="text-xs text-gray-300 mt-1">Note Client</div>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-8 right-8 flex gap-2">
          <div className="w-8 h-1 rounded-full bg-secondary"></div>
          <div className="w-2 h-1 rounded-full bg-white/40"></div>
        </div>
      </div>
    </div>
  );
}
