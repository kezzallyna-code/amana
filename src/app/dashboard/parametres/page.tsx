import { User, Shield, Sliders, Bell, Lock, LogOut } from "lucide-react";

export default function ParametresPage() {
  return (
    <div className="p-6 lg:p-8 pb-28">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary mb-2">Paramètres du Compte</h1>
        <p className="text-gray-500 text-sm">
          Gérez vos informations personnelles, votre sécurité et vos préférences de plateforme.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-2 space-y-6">
          {/* Informations Personnelles */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-primary" />
                <h2 className="font-bold text-primary text-sm">Informations Personnelles</h2>
              </div>
              <button className="text-[10px] font-bold text-secondary uppercase tracking-widest hover:underline">
                Modifier
              </button>
            </div>

            <div className="flex items-center gap-5 mb-8">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                <User className="w-8 h-8" />
              </div>
              <div>
                <div className="text-sm font-bold text-primary mb-1">Photo de profil</div>
                <div className="text-xs text-gray-400">JPG, GIF ou PNG. Max 2Mo.</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <div>
                <label className="block text-[10px] text-gray-400 uppercase mb-2">Nom complet</label>
                <div className="text-sm font-semibold text-primary border-b border-gray-100 pb-2">Ammar Belhadj</div>
              </div>
              <div>
                <label className="block text-[10px] text-gray-400 uppercase mb-2">E-mail</label>
                <div className="text-sm font-semibold text-primary border-b border-gray-100 pb-2">ammar.b@amanna.dz</div>
              </div>
              <div>
                <label className="block text-[10px] text-gray-400 uppercase mb-2">Téléphone</label>
                <div className="text-sm font-semibold text-primary border-b border-gray-100 pb-2">+213 550 12 34 56</div>
              </div>
              <div>
                <label className="block text-[10px] text-gray-400 uppercase mb-2">Ville</label>
                <div className="text-sm font-semibold text-primary border-b border-gray-100 pb-2">Alger</div>
              </div>
              <div>
                <label className="block text-[10px] text-gray-400 uppercase mb-2">Pays</label>
                <div className="text-sm font-semibold text-primary border-b border-gray-100 pb-2">Algérie</div>
              </div>
            </div>
          </div>

          {/* Sécurité */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-5 h-5 text-primary" />
              <h2 className="font-bold text-primary text-sm">Sécurité</h2>
            </div>

            <div className="mb-6">
              <h3 className="text-xs font-bold text-primary mb-3">Changer le mot de passe</h3>
              <div className="space-y-3">
                <input type="password" placeholder="Nouveau mot de passe" className="w-full bg-gray-50 border border-transparent rounded-lg px-4 py-2.5 text-sm focus:bg-white focus:border-primary/30 focus:outline-none" />
                <input type="password" placeholder="Confirmer le mot de passe" className="w-full bg-gray-50 border border-transparent rounded-lg px-4 py-2.5 text-sm focus:bg-white focus:border-primary/30 focus:outline-none" />
              </div>
            </div>

            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xs font-bold text-primary mb-1">Authentification à deux facteurs (2FA)</h3>
                <p className="text-[11px] text-gray-500">Sécurisez votre compte par SMS ou App</p>
              </div>
              {/* Toggle Switch */}
              <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-primary mb-3">Historique des connexions</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Chrome - Alger, DZ</span>
                  <span className="text-gray-400">Aujourd'hui, 14:20</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Safari - Paris, FR</span>
                  <span className="text-gray-400">Hier, 09:15</span>
                </div>
              </div>
            </div>
          </div>

          {/* Préférences */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <Sliders className="w-5 h-5 text-primary" />
              <h2 className="font-bold text-primary text-sm">Préférences</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-[10px] text-gray-400 uppercase mb-2">Langue d'affichage</label>
                <select className="w-full border-b border-gray-200 py-2 text-sm text-primary font-semibold focus:outline-none bg-transparent">
                  <option>Français</option>
                  <option>English</option>
                  <option>العربية</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-gray-400 uppercase mb-2">Devise de référence</label>
                <select className="w-full border-b border-gray-200 py-2 text-sm text-primary font-semibold focus:outline-none bg-transparent">
                  <option>DZD - Dinar Algérien</option>
                  <option>EUR - Euro</option>
                  <option>USD - Dollar US</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold text-primary mb-1">Thème visuel</h3>
                <p className="text-[11px] text-gray-500">Mode clair / sombre</p>
              </div>
              <div className="flex bg-gray-50 rounded-lg p-1">
                <button className="px-4 py-1.5 bg-white shadow-sm rounded flex items-center gap-2 text-xs font-semibold text-primary">
                  <span>☀️</span> Clair
                </button>
                <button className="px-4 py-1.5 rounded flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-primary transition-colors">
                  <span>🌙</span> Sombre
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6">
          {/* Abonnement */}
          <div className="bg-primary rounded-2xl p-6 text-white shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 rounded bg-secondary/20 flex items-center justify-center">
                <span className="text-secondary text-xs">★</span>
              </div>
              <h2 className="font-bold text-sm">Abonnement</h2>
            </div>
            
            <div className="mb-5">
              <div className="text-[10px] text-white/60 uppercase mb-1">Plan actuel</div>
              <div className="text-lg font-bold text-secondary">Premium</div>
            </div>

            <div className="mb-6">
              <div className="text-[10px] text-white/60 uppercase mb-1">Date de renouvellement</div>
              <div className="text-sm font-semibold">14 Oct 2025</div>
            </div>

            <button className="w-full bg-secondary hover:bg-secondary-hover text-primary font-bold py-3 rounded-xl transition-colors text-xs">
              Mettre à niveau
            </button>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-5 h-5 text-primary" />
              <h2 className="font-bold text-primary text-sm">Notifications</h2>
            </div>
            
            <div className="space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <div className="w-4 h-4 rounded bg-primary text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-xs text-primary font-medium">Notifications e-mail hebdomadaires</span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <div className="w-4 h-4 rounded bg-primary text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-xs text-primary font-medium">Alertes d'investissement en temps réel</span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <div className="w-4 h-4 rounded border-2 border-gray-200 flex-shrink-0 mt-0.5"></div>
                <span className="text-xs text-gray-500 font-medium">Actualités des projets et rapports</span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <div className="w-4 h-4 rounded bg-primary text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-xs text-primary font-medium">Alertes de transactions et virements</span>
              </label>
            </div>
          </div>

          {/* Confidentialité */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-5 h-5 text-primary" />
              <h2 className="font-bold text-primary text-sm">Confidentialité</h2>
            </div>
            
            <div className="space-y-4 text-xs font-semibold text-primary">
              <button className="flex items-center gap-2 hover:text-secondary transition-colors">
                <Sliders className="w-4 h-4 text-gray-400" /> Gestion des données personnelles
              </button>
              <button className="flex items-center gap-2 hover:text-secondary transition-colors">
                <Shield className="w-4 h-4 text-gray-400" /> Politique de confidentialité
              </button>
            </div>
          </div>

          {/* Security Banner */}
          <div className="bg-primary/95 rounded-2xl p-6 text-white text-center shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 flex items-center justify-center">
              <Shield className="w-32 h-32" />
            </div>
            <div className="relative z-10">
              <div className="font-bold text-sm mb-1">Votre sécurité est notre priorité.</div>
              <div className="text-[10px] text-white/70">Cryptage de niveau bancaire certifié</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-64 right-0 bg-white border-t border-gray-200 px-8 py-4 flex items-center justify-between z-30 shadow-lg">
        <div className="flex gap-4">
          <button className="text-xs font-bold text-gray-500 hover:text-primary transition-colors">
            Annuler
          </button>
          <button className="bg-primary hover:bg-primary-dark text-white text-xs font-semibold px-6 py-2.5 rounded-xl transition-colors">
            Enregistrer les modifications
          </button>
        </div>
        <button className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-red-500 transition-colors">
          <LogOut className="w-4 h-4" /> Se déconnecter
        </button>
      </div>
    </div>
  );
}
