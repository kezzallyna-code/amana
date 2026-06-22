"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle, CreditCard, Loader2 } from "lucide-react";
import { subscriptionService } from "@/services/subscription";
import Navbar from "@/components/Navbar";

function PaiementPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") as "base" | "premium" || "base";

  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const amount = plan === "premium" ? "3950 DA" : "1950 DA";

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(async () => {
      await subscriptionService.subscribeToPlan(plan);
      setSuccess(true);

      // Redirect to proposer after 2 seconds
      setTimeout(() => {
        router.push("/proposer");
      }, 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary pb-20">
        <Navbar />
      </div>

      <div className="max-w-xl mx-auto px-6 -mt-30">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Finaliser l'abonnement</h1>
            <p className="text-gray-500">Plan sélectionné : <span className="font-semibold text-primary capitalize">{plan}</span></p>
            <p className="text-2xl font-bold text-secondary mt-2">{amount} <span className="text-sm font-normal text-gray-500">/mois</span></p>
          </div>

          {success ? (
            <div className="flex flex-col items-center justify-center py-8">
              <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
              <h2 className="text-xl font-bold text-gray-900 mb-2">Paiement Réussi !</h2>
              <p className="text-gray-500 text-center mb-6">Votre abonnement est maintenant actif. Redirection vers votre espace...</p>
              <Loader2 className="w-6 h-6 text-primary animate-spin" />
            </div>
          ) : (
            <form onSubmit={handlePayment} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom sur la carte</label>
                <input required type="text" placeholder="Ex: Jean Dupont" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Numéro de carte</label>
                <input required type="text" placeholder="0000 0000 0000 0000" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date d'expiration</label>
                  <input required type="text" placeholder="MM/AA" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                  <input required type="text" placeholder="123" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none" />
                </div>
              </div>
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                {isProcessing ? <><Loader2 className="w-5 h-5 animate-spin" /> Traitement...</> : `Payer ${amount}`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PaiementPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">Chargement...</div>}>
      <PaiementPageContent />
    </Suspense>
  );
}
