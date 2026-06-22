"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2, Mail, Phone, MapPin, Calendar, Edit2, Shield,
  TrendingUp, TrendingDown, ArrowUpRight, Download, LogOut,
  Eye, EyeOff, ChevronRight
} from "lucide-react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const recentInvestments = [
  { project: "Residency Zayed", category: "Immobilier", date: "7 Avr 2024", amount: "50 000 DZD", status: "ACTIF", trend: "up" },
  { project: "Home Centro Solartimes", category: "Énergie", date: "29 Jan 2024", amount: "1 200 000 DZD", status: "ACTIF", trend: "up" },
  { project: "LagMyrtheFit Inc", category: "LogiTech", date: "7 Fév 2024", amount: "4000000 DZD", status: "CLÔTURÉ", trend: "down" },
];

const statusColors: Record<string, string> = {
  "ACTIF": "bg-green-100 text-green-700",
  "CLÔTURÉ": "bg-gray-100 text-gray-600",
};

export default function ProfilPage() {
  const router = useRouter();
  const [showPhone, setShowPhone] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    router.push('/connexion');
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="bg-primary">
        <Navbar />
        <div className="pt-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-10">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-xl font-bold text-primary">Profil Utilisateur</h1>
          <button className="flex items-center gap-2 text-sm border border-gray-300 hover:border-primary text-gray-600 hover:text-primary px-4 py-2 rounded-lg transition-colors">
            <Edit2 className="w-4 h-4" /> Editer
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN */}
          <div className="space-y-6">
            {/* User Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary overflow-hidden">
                    <span>S</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="font-bold text-primary text-base">Sidi Ahmed Mansouri</h2>
                  <p className="text-xs text-gray-500">Conseiller Financier</p>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-[10px] text-gray-400 uppercase">Total Assets</div>
                      <div className="text-lg font-extrabold text-primary">2.450.000</div>
                      <div className="text-[10px] text-green-500 flex items-center gap-0.5"><TrendingUp className="w-3 h-3" /> +20% annuels</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-400 uppercase">Gains Réalisés</div>
                      <div className="text-lg font-extrabold text-primary">185.000</div>
                      <div className="text-[10px] text-gray-400">223</div>
                      <div className="text-[10px] text-gray-400 truncate">✉ sidi.ahmed@amanaa.dz</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Row */}
              <div className="flex gap-4 border-t pt-4">
                <div className="flex-1 text-center">
                  <div className="text-[10px] text-gray-400 uppercase mb-1">Projets Financés</div>
                  <div className="text-xl font-bold text-primary">08</div>
                </div>
                <div className="flex-1 text-center border-l">
                  <div className="text-[10px] text-gray-400 uppercase mb-1">Investissement Total</div>
                  <div className="flex justify-center gap-1">
                    {["bg-primary", "bg-secondary", "bg-green-400", "bg-blue-400"].map((c, i) => (
                      <div key={i} className={`w-5 h-5 rounded-full ${c} border-2 border-white`}></div>
                    ))}
                  </div>
                </div>
                <div className="flex-1 text-center border-l">
                  <div className="text-[10px] text-gray-400 uppercase mb-1">Abonnement Actuel</div>
                  <span className="text-xs font-bold bg-secondary text-white px-2 py-0.5 rounded">PREMIUM</span>
                  <div className="text-[10px] text-gray-400 mt-1">Renouvellement: 12/02/2025</div>
                </div>
              </div>
            </div>

            {/* Personal Info */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-primary text-sm">Informations Personnelles</h3>
                <button className="text-gray-400 hover:text-primary transition-colors">
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3 text-sm">
                {[
                  { icon: Mail, label: "sidi.ahmed@amanaa.dz" },
                  { icon: Phone, label: "+213 555 12 34 56" },
                  { icon: MapPin, label: "Alger, Algérie" },
                  { icon: Calendar, label: "Inscrit le 12 Jan 2021" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 text-gray-600">
                    <Icon className="w-4 h-4 text-secondary flex-shrink-0" />
                    <span className="text-xs">{label}</span>
                  </div>
                ))}
              </div>
              <button className="mt-5 w-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold py-2.5 rounded-lg transition-colors">
                Enregistrer les modifications
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-2 space-y-6">
            {/* Security */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-primary text-sm flex items-center gap-2">
                  <Shield className="w-4 h-4 text-secondary" /> Sécurité
                </h3>
              </div>

              <div className="space-y-4">
                {/* 2FA */}
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div>
                    <div className="text-sm font-semibold text-primary">Authentifier à deux facteurs (2FA)</div>
                    <div className="text-xs text-gray-500 mt-0.5">Activé le 10/02/2024 – Dernier usage: Récemment</div>
                  </div>
                  <button
                    onClick={() => setTwoFactor(!twoFactor)}
                    className={`relative inline-flex h-6 w-11 rounded-full transition-colors ${twoFactor ? "bg-primary" : "bg-gray-300"}`}
                  >
                    <span className={`inline-block w-4 h-4 bg-white rounded-full shadow transition-transform mt-1 ${twoFactor ? "translate-x-6" : "translate-x-1"}`}></span>
                  </button>
                </div>

                {/* Recovery email */}
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div>
                    <div className="text-sm font-semibold text-primary">Phone : Via App Phone</div>
                    <div className="text-xs text-gray-500 mt-0.5">+213 *** *** 56</div>
                  </div>
                  <button className="text-xs text-secondary font-semibold hover:underline">Renouveler</button>
                </div>

                {/* Change password */}
                <div>
                  <button className="text-sm font-semibold text-primary hover:text-secondary transition-colors flex items-center gap-2">
                    Changer le mot de passe <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-primary text-sm mb-5">Préférences</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-2">Langue</label>
                  <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white">
                    <option>Français</option>
                    <option>العربية</option>
                    <option>English</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-2">Devise</label>
                  <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white">
                    <option>DZD · Dinar Algérien</option>
                    <option>EUR</option>
                    <option>USD</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-gray-500">Notifications</label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={emailNotifs} onChange={() => setEmailNotifs(!emailNotifs)} className="accent-primary w-4 h-4" />
                    <span className="text-xs text-gray-600">Alertes par E-mail</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={smsNotifs} onChange={() => setSmsNotifs(!smsNotifs)} className="accent-primary w-4 h-4" />
                    <span className="text-xs text-gray-600">Rapports à vécueil</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Recent Investments */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-primary text-sm">Derniers Investissements</h3>
                <Link href="/projets" className="text-xs text-secondary font-semibold hover:underline">Voir tous mes projets</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left text-xs font-semibold text-gray-400 pb-3">PROJET</th>
                      <th className="text-left text-xs font-semibold text-gray-400 pb-3">DATE</th>
                      <th className="text-right text-xs font-semibold text-gray-400 pb-3">MONTANT</th>
                      <th className="text-center text-xs font-semibold text-gray-400 pb-3">STATUT</th>
                      <th className="text-center text-xs font-semibold text-gray-400 pb-3"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {recentInvestments.map((inv, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3.5">
                          <div className="font-semibold text-primary text-xs">{inv.project}</div>
                          <div className="text-[10px] text-gray-400">{inv.category}</div>
                        </td>
                        <td className="py-3.5 text-xs text-gray-500">{inv.date}</td>
                        <td className="py-3.5 text-xs font-semibold text-primary text-right">{inv.amount}</td>
                        <td className="py-3.5 text-center">
                          <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${statusColors[inv.status]}`}>
                            {inv.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-center">
                          {inv.trend === "up" ? (
                            <ArrowUpRight className="w-4 h-4 text-green-500 mx-auto" />
                          ) : (
                            <TrendingDown className="w-4 h-4 text-red-400 mx-auto" />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Error / Download row */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <span className="text-xs text-red-500">⚠ Erreur de chargement — <button className="underline">Réessayer</button></span>
                <button onClick={handleLogout} className="flex items-center gap-1.5 text-xs text-red-500 font-semibold hover:underline">
                  <LogOut className="w-3.5 h-3.5" /> Se déconnecter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
