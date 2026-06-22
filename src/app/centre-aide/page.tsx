"use client";

import { useState } from "react";
import { Search, Info, User, TrendingUp, Briefcase, CreditCard, Shield, ChevronDown, Mail, Phone, Clock, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = [
  { icon: Info, title: "Général", desc: "Découvrez Amanaa Invest et notre mission d'investissement éthique." },
  { icon: User, title: "Compte Utilisateur", desc: "Gérez votre profil, vos documents et vos préférences de notification." },
  { icon: TrendingUp, title: "Investisseurs", desc: "Tout sur les opportunités de rendement et la gestion de portefeuille." },
  { icon: Briefcase, title: "Porteurs de Projet", desc: "Accompagnement pour lever des fonds et financer votre croissance." },
  { icon: CreditCard, title: "Paiements", desc: "Détails sur les transactions, frais et délais de versement." },
  { icon: Shield, title: "Sécurité", desc: "Protocoles de protection et conformité réglementaire." }
];

const faqs = [
  { question: "Comment ouvrir un compte investisseur ?", answer: "Pour ouvrir un compte, cliquez sur 'S'inscrire' en haut à droite. Vous devrez fournir une pièce d'identité valide et un justificatif de domicile pour passer notre vérification KYC." },
  { question: "Quels sont les frais de gestion appliqués ?", answer: "Nous appliquons des frais de gestion transparents de 1.5% par an sur les fonds investis. Aucun frais n'est prélevé lors de l'ouverture du compte ou sur les dépôts." },
  { question: "Mes fonds sont-ils garantis ?", answer: "Tous nos investissements sont adossés à des actifs réels (immobiliers, industriels, etc.), ce qui limite considérablement les risques, bien qu'aucun investissement ne soit garanti à 100%." }
];

export default function CentreAidePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Hero Header */}
      <div className="bg-primary-dark">
        <Navbar />
        <div className="pt-24 pb-20 px-6 md:px-12 lg:px-24 flex flex-col items-center justify-center text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-8 font-serif">Centre d'Aide</h1>
          <div className="w-full max-w-2xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Rechercher une question ou un sujet..." 
              className="w-full pl-12 pr-4 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 shadow-lg text-primary font-medium"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* LEFT CONTENT (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-14">
            
            {/* Categories */}
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                <div className="w-1.5 h-6 bg-secondary rounded-full"></div>
                Catégories
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {categories.map((cat, i) => (
                  <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="w-10 h-10 rounded-md bg-secondary/10 flex items-center justify-center mb-4">
                      <cat.icon className="w-5 h-5 text-secondary" />
                    </div>
                    <h3 className="font-bold text-primary mb-2 text-sm">{cat.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{cat.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQs */}
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                <div className="w-1.5 h-6 bg-secondary rounded-full"></div>
                Questions Fréquentes
              </h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm">
                    <button 
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-semibold text-primary text-sm">{faq.question}</span>
                      <ChevronDown className={`w-4 h-4 text-secondary transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                    </button>
                    {openFaq === i && (
                      <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Contact Form */}
            <section className="bg-[#f0ece5] rounded-2xl p-8 border border-gray-200 shadow-sm">
              <h2 className="text-xl font-bold text-primary mb-2">Envoyez-nous un message</h2>
              <p className="text-sm text-gray-600 mb-8">Vous n'avez pas trouvé votre réponse ? Notre équipe vous répondra dans les plus brefs délais.</p>
              
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-gray-600 mb-1.5">Nom complet</label>
                    <input type="text" className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary/30 bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1.5">Email</label>
                    <input type="email" className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary/30 bg-white" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1.5">Sujet</label>
                  <div className="relative">
                    <select className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary/30 bg-white appearance-none text-gray-700 text-sm">
                      <option>Question sur mon compte</option>
                      <option>Problème de paiement</option>
                      <option>Support technique</option>
                      <option>Autre</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1.5">Message</label>
                  <textarea rows={4} className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary/30 bg-white resize-none"></textarea>
                </div>
                <div className="flex justify-end pt-2">
                  <button type="submit" className="bg-secondary hover:bg-secondary-hover text-white font-semibold py-2.5 px-6 rounded-md transition-colors text-sm">
                    Envoyer ma demande
                  </button>
                </div>
              </form>
            </section>

          </div>

          {/* RIGHT SIDEBAR (lg:col-span-1) */}
          <div className="space-y-6">
            
            {/* Direct Support Card */}
            <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
              <h3 className="font-bold text-primary mb-6 flex items-center gap-2 text-lg">
                <span className="text-secondary">🎧</span> Support Direct
              </h3>
              
              <div className="space-y-5">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-[#e6f4ea] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-4 h-4 text-[#1e8e3e]" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-0.5">Email</div>
                    <div className="text-xs font-bold text-primary">support@amannaa.invest</div>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-[#e6f4ea] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone className="w-4 h-4 text-[#1e8e3e]" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-0.5">Téléphone</div>
                    <div className="text-xs font-bold text-primary">+213 1 23 45 67 89</div>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-[#e6f4ea] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4 text-[#1e8e3e]" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-0.5">Horaires</div>
                    <div className="text-xs font-bold text-primary">Lun - Ven : 09h - 18h</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-gray-100">
                <div className="flex justify-between text-[10px] font-semibold text-gray-500 mb-2">
                  <span>Réponse moyenne</span>
                  <span className="text-secondary">&lt; 24h</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1">
                  <div className="bg-secondary h-1 rounded-full w-4/5"></div>
                </div>
              </div>
            </div>

            {/* Investor Guide Card */}
            <div className="bg-[#033022] rounded-xl shadow-md p-6 relative overflow-hidden group">
              {/* Abstract decorative shapes */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="relative z-10">
                <h3 className="font-bold text-white mb-2 text-sm">Guide Investisseur</h3>
                <p className="text-gray-300 text-xs leading-relaxed mb-6">
                  Téléchargez notre guide complet pour maîtriser vos investissements sur notre plateforme.
                </p>
                <button className="w-full bg-secondary hover:bg-secondary-hover text-white text-xs font-bold py-3 rounded-lg transition-colors flex justify-center items-center gap-2">
                  <Download className="w-4 h-4" />
                  Télécharger le PDF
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
