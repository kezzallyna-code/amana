"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Shield, CheckCircle, HelpCircle, ChevronRight, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const trustBadges = [
  { icon: Shield, label: "Vérification d'Identité", sub: "KYC strict pour chaque utilisateur" },
  { icon: CheckCircle, label: "Contrat notarié", sub: "Engagements légaux devant notaire" },
  { icon: HelpCircle, label: "Documents certifiés", sub: "Audit complet des opportunités" },
  { icon: Shield, label: "Protection investisseurs", sub: "Fonds sécurisés et monitoring" },
];

export default function InvestirPage() {
  const params = useParams();
  const id = params.id;
  const [amount, setAmount] = useState(25000);
  const minAmount = 1000;
  const maxAmount = 100000;
  const annualYield = 12.4;
  const years = 3;
  const roiTotal = Math.round(amount * (1 + (annualYield / 100) * years));
  const monthlyPayment = (roiTotal / (years * 12)).toFixed(2);

  const percent = ((amount - minAmount) / (maxAmount - minAmount)) * 100;

  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="bg-primary">
        <Navbar />
        <div className="pt-20"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-10">
        {/* Back */}
        <Link href={`/projets/${id}`} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Retour au projet
        </Link>

        {/* Header */}
        <div className="mb-8">
          <p className="text-xs text-gray-500 mb-1">
            Veuillez revoir les détails de votre contribution pour le projet{" "}
            <span className="font-semibold text-primary">The Obsidian Tech Plaza</span>.
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-primary">Finalisez Votre Investissement</h1>
        </div>

        {/* Investment Config Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-primary">Configuration de l'investissement</h2>
            <Link href="/centre-aide" className="text-xs text-secondary flex items-center gap-1 hover:underline">
              <HelpCircle className="w-3.5 h-3.5" /> Besoin d'aide ? Parlez avec le conseiller
            </Link>
          </div>

          <p className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-3">Sélectionnez le montant</p>

          {/* Slider + Input */}
          <div className="flex items-center gap-4 mb-2">
            <div className="flex-1">
              <input
                type="range"
                min={minAmount}
                max={maxAmount}
                step={500}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #d3a84b ${percent}%, #e5e7eb ${percent}%)`,
                }}
              />
            </div>
            <div className="w-28">
              <input
                type="number"
                value={amount}
                min={minAmount}
                max={maxAmount}
                onChange={(e) => setAmount(Math.min(maxAmount, Math.max(minAmount, Number(e.target.value))))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-bold text-primary focus:outline-none focus:ring-2 focus:ring-primary/30 text-right"
              />
            </div>
          </div>
          <div className="flex justify-between text-xs text-gray-400 mb-6">
            <span>{minAmount.toLocaleString()} Da MIN</span>
            <span>{maxAmount.toLocaleString()} Da MAX</span>
          </div>

          {/* ROI Simulator */}
          <div className="bg-background rounded-xl p-5 border border-gray-100">
            <p className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-4">Simulateur de rendements attendus</p>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-gray-500 mb-1">Rendement annuel estimé</div>
                <div className="text-2xl font-extrabold text-primary">{annualYield}%</div>
              </div>
              <div className="border-x border-gray-200 px-4">
                <div className="text-xs text-gray-500 mb-1">ROI Total ({years} ans)</div>
                <div className="text-2xl font-extrabold text-secondary">{roiTotal.toLocaleString()} Da</div>
              </div>
              <div className="pl-4">
                <div className="text-xs text-gray-500 mb-1">Paiement mensuel</div>
                <div className="text-2xl font-extrabold text-primary">{Number(monthlyPayment).toLocaleString()} Da</div>
              </div>
            </div>
          </div>
        </div>

        {/* General Conditions */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-6">
          <h2 className="font-bold text-primary mb-5">Conditions Générales du Projet</h2>
          <div className="space-y-4">
            {[
              {
                title: "Période de blocage de 36 mois",
                desc: "Les fonds sont engagés pour la durée de la phase de construction et de mise en location.",
              },
              {
                title: "Distributions trimestrielles",
                desc: "Le partage des bénéfices est effectué tous les 90 jours après l'achèvement du projet.",
              },
              {
                title: "Sécurité adossée à des actifs",
                desc: "L'investissement est garanti par l'actif immobilier sous-jacent.",
              },
            ].map((cond) => (
              <div key={cond.title} className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-primary mb-0.5">{cond.title}</div>
                  <div className="text-xs text-gray-500">{cond.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="mb-10">
          <Link
            href={`/projets/${id}/rendez-vous?amount=${amount}`}
            className="block w-full bg-primary hover:bg-primary-dark text-white text-center font-semibold py-4 rounded-xl transition-colors shadow-lg hover:shadow-xl text-lg"
          >
            Continuer vers le rendez-vous
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="text-center mb-8">
          <h2 className="text-lg font-bold text-primary mb-6">Une plateforme certifiée pour votre sécurité</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex flex-col items-center p-4 border border-secondary/30 rounded-xl bg-white">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-3">
                  <badge.icon className="w-6 h-6 text-secondary" />
                </div>
                <div className="text-xs font-bold text-primary text-center mb-1">{badge.label}</div>
                <div className="text-[10px] text-gray-500 text-center">{badge.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
