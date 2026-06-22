"use client";

import { useState } from "react";
import { CheckCircle, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const faqs = [
  {
    q: "Puis-je changer de plan plus tard ?",
    a: "Oui, vous pouvez passer à un plan supérieur ou inférieur à tout moment. Les changements prennent effet au début de votre prochain cycle de facturation.",
  },
  {
    q: "Que signifie \"Accès Anticipé\" ?",
    a: "Les membres Premium découvrent en avant-première les nouvelles opportunités d'investissement avec une fenêtre de 48 heures pour examiner et investir dans de nouveaux projets, avant qu'ils ne soient ouverts au public.",
  },
  {
    q: "Y a-t-il des coûts cachés ?",
    a: "Amanaa Invest s'engage à une transparence totale. Tous les frais sont clairement indiqués dans votre espace dédié, et aucun frais inconnu ne sera jamais prélevé.",
  },
];

const comparisonRows = [
  { feature: "Accès aux Projets", base: "Service Publiques Uniquement", premium: "Global & Accès Anticipé" },
  { feature: "Niveau de Vérification", base: "Standard Mensuel", premium: "Métriques Avancées en Temps Réel" },
  { feature: "Service Client", base: "Via Tickets: 48h+", premium: "Gestionnaire Dédié (Instantané)" },
  { feature: "Frais de Gestion", base: "2.5%", premium: "Frais Réduits 0.75%" },
  { feature: "Avantages Communautés", base: "Accès En Vue", premium: "Réseau Invité Cercle + Événements" },
];

export default function TarifsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Navbar */}
      <Navbar />

      {/* Hero / Pricing Plans */}
      <section className="relative bg-primary pt-40 pb-32 px-6 md:px-12 lg:px-24 overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 text-balance">
            Choisissez Votre Voie vers la Croissance
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            Des outils, qui que vous soyez, de votre plateforme à une progression fierté. Démarrez sans contrat avec la plateforme d'Amanaa Invest.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="relative z-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Base Plan */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200 flex flex-col">
            <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-2">ABONNEMENT</p>
            <h2 className="text-2xl font-bold text-primary mb-1">Plan de Base</h2>
            <div className="flex items-end gap-1 mb-6">
              <span className="text-6xl font-extrabold text-primary">1950</span>
              <span className="text-2xl font-bold text-primary mb-2">DA</span>
              <span className="text-gray-400 text-sm mb-2">/mois</span>
            </div>
            <p className="text-sm text-gray-500 mb-6">
              Accès abonnement plus pour les investisseurs qui souhaitent explorer la croissance nationale.
            </p>
            <ul className="space-y-3 mb-8 flex-grow">
              {[
                "Accès aux Investis Publics",
                "Tableau de Bord Analytique de Base",
                "Forum Communautaire Standard",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/paiement?plan=base" className="mt-auto block text-center w-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold py-3 rounded-lg transition-colors">
              Commencer
            </Link>
          </div>

          {/* Premium Plan */}
          <div className="bg-primary rounded-2xl p-8 shadow-2xl border-2 border-secondary flex flex-col relative overflow-hidden">
            {/* Recommended badge */}
            <div className="absolute top-5 right-5 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider">
              RECOMMANDÉ
            </div>
            <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-secondary/10 rounded-full blur-2xl pointer-events-none"></div>

            <p className="text-xs uppercase tracking-widest text-secondary font-semibold mb-2">PLAN EXCLUSIF SOUVERAIN</p>
            <h2 className="text-2xl font-bold text-white mb-1">Plan Premium</h2>
            <div className="flex items-end gap-1 mb-6">
              <span className="text-6xl font-extrabold text-secondary">3950</span>
              <span className="text-2xl font-bold text-secondary mb-2">DA</span>
              <span className="text-gray-400 text-sm mb-2">/mois</span>
            </div>
            <p className="text-sm text-gray-300 mb-6">
              Accès exclusif à tous les investissements Premium avec des métriques avancées et un soutien personnalisé.
            </p>
            <ul className="space-y-3 mb-8 flex-grow relative z-10">
              {[
                "Accès Anticipé Projets (48h+)",
                "Données Avancées & Scoring IA",
                "Gestionnaire de Compte Dédié",
                "Taux de Rendement Supérieur (+5%)",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-white">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/paiement?plan=premium" className="relative z-10 mt-auto block text-center w-full bg-secondary hover:bg-secondary-hover text-white font-semibold py-3 rounded-lg transition-colors">
              Passer au Premium
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Comparaison Détaillée</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Analysez les avantages spécifiques de votre investissement en prenant conseil pour faire un choix éclairé de capital.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
            {/* Header */}
            <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200">
              <div className="p-4 text-xs uppercase tracking-widest font-bold text-gray-500">Fonctionnalité</div>
              <div className="p-4 text-xs uppercase tracking-widest font-bold text-gray-500 border-l border-gray-200">Base</div>
              <div className="p-4 text-xs uppercase tracking-widest font-bold text-secondary border-l border-gray-200">Premium</div>
            </div>
            {/* Rows */}
            {comparisonRows.map((row, i) => (
              <div
                key={row.feature}
                className={`grid grid-cols-3 border-b border-gray-100 last:border-b-0 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}
              >
                <div className="p-4 text-sm font-semibold text-primary">{row.feature}</div>
                <div className="p-4 text-sm text-gray-500 border-l border-gray-100">{row.base}</div>
                <div className="p-4 text-sm font-semibold text-primary border-l border-gray-100">{row.premium}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="pb-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Foire Aux Questions</h2>
            <p className="text-gray-600">Des réponses claires pour vous permettre d'investir sereinement.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <button
                  id={`faq-btn-${i}`}
                  className="w-full flex justify-between items-center p-5 text-left bg-white hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span className="font-semibold text-primary">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-secondary flex-shrink-0 ml-4 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 pt-2 bg-white text-gray-600 text-sm leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gray-600 mb-4">Prêt à commencer votre parcours d'investissement ?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-8 rounded-md transition-colors">
              Voir les Projets
            </Link>
            <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold py-3 px-8 rounded-md transition-colors">
              Contacter l'équipe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
