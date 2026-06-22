"use client";

import { useEffect, useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import { CreditCard, CheckCircle, ArrowUpCircle, History, AlertCircle, Bell } from "lucide-react";
import Link from "next/link";
import { subscriptionService } from "@/services/subscription";
import { authService } from "@/services/auth";
import { User, SubscriptionPlan } from "@/types";
import { useRouter } from "next/navigation";

export default function AbonnementPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const currentUser = await authService.getCurrentUser();
      if (!currentUser) {
        router.push("/connexion");
      } else {
        setUser(currentUser);
      }
      setIsLoading(false);
    };
    fetchUser();
  }, [router]);

  if (isLoading) return null;

  if (user?.role === "investor") {
    return (
      <div className="flex h-screen bg-gray-50 overflow-hidden">
        <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 px-8 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="w-96">
            <h1 className="font-bold text-lg text-primary">Tableau de Bord</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard/notifications" className="relative p-2 text-gray-500 hover:text-primary transition-colors block">
              <Bell className="w-5 h-5" />
            </Link>
            <Link href="/profil" className="hover:opacity-80 transition-opacity ml-1">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-sm font-bold text-white shadow-sm border-2 border-white relative overflow-hidden">
                <span className="relative z-10">{user?.nom?.charAt(0) || "I"}</span>
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm text-center">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-primary mb-2">Accès non requis</h2>
              <p className="text-gray-500">En tant qu'investisseur, votre accès est gratuit. Vous n'avez pas besoin de gérer d'abonnement.</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const isPremium = user?.subscription_plan === "premium";
  const isActive = user?.subscription_status === "active";

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 px-8 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="w-96">
            <h1 className="font-bold text-lg text-primary">Abonnement</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard/notifications" className="relative p-2 text-gray-500 hover:text-primary transition-colors block">
              <Bell className="w-5 h-5" />
            </Link>
            <Link href="/profil" className="hover:opacity-80 transition-opacity ml-1">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-sm font-bold text-white shadow-sm border-2 border-white relative overflow-hidden">
                <span className="relative z-10">{user?.nom?.charAt(0) || "P"}</span>
              </div>
            </Link>
          </div>
        </header>
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div>
              <h1 className="text-2xl font-bold text-primary mb-1">Gestion de l'abonnement</h1>
              <p className="text-gray-500 text-sm">Gérez votre plan actuel, vos factures et vos options de paiement.</p>
            </div>

            {/* Current Plan Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${isPremium ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-lg font-bold text-gray-900">
                        {isPremium ? "Plan Premium" : user?.subscription_plan === "base" ? "Plan de Base" : "Aucun Plan Actif"}
                      </h2>
                      {isActive && (
                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> Actif
                        </span>
                      )}
                      {!isActive && user?.subscription_plan !== "none" && (
                        <span className="bg-red-100 text-red-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
                          Expiré
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">
                      {isPremium ? "3950 DA / mois" : user?.subscription_plan === "base" ? "1950 DA / mois" : "Vous devez souscrire à un plan pour publier des projets."}
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  {!isActive ? (
                    <button onClick={() => router.push("/tarifs")} className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold py-2.5 px-6 rounded-lg transition-colors shadow-sm">
                      Souscrire un plan
                    </button>
                  ) : (
                    <>
                      <button className="border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-semibold py-2.5 px-6 rounded-lg transition-colors">
                        Annuler
                      </button>
                      {!isPremium && (
                        <button onClick={() => router.push("/tarifs")} className="bg-secondary hover:bg-secondary-hover text-white text-sm font-semibold py-2.5 px-6 rounded-lg transition-colors shadow-sm flex items-center gap-2">
                          <ArrowUpCircle className="w-4 h-4" />
                          Passer au Premium
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
              
              {isActive && (
                <div className="bg-gray-50 p-6 md:px-8">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Prochain prélèvement : <strong className="text-gray-900">18 Juillet 2026</strong></span>
                    <button className="text-primary font-semibold hover:underline">Mettre à jour la carte</button>
                  </div>
                </div>
              )}
            </div>

            {/* Invoices */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <History className="w-5 h-5 text-gray-400" />
                  Historique de facturation
                </h3>
                <button className="text-sm text-primary font-semibold hover:underline">Télécharger tout</button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 text-gray-500">
                      <th className="pb-3 font-medium">Date</th>
                      <th className="pb-3 font-medium">Description</th>
                      <th className="pb-3 font-medium">Montant</th>
                      <th className="pb-3 font-medium">Statut</th>
                      <th className="pb-3 font-medium"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {isActive ? (
                      <tr>
                        <td className="py-4 text-gray-900">18 Juin 2026</td>
                        <td className="py-4 text-gray-600">Abonnement {isPremium ? "Premium" : "Base"} - Mensuel</td>
                        <td className="py-4 text-gray-900 font-medium">{isPremium ? "3950 DA" : "1950 DA"}</td>
                        <td className="py-4">
                          <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">Payé</span>
                        </td>
                        <td className="py-4 text-right">
                          <button className="text-secondary font-semibold hover:underline">PDF</button>
                        </td>
                      </tr>
                    ) : (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-gray-500">
                          Aucune facture disponible pour le moment.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
