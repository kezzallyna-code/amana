"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, MessageSquare, Eye, PlusCircle, Tag, TrendingUp, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Discussion = {
  id: number;
  author: string;
  authorBadge?: string;
  timeAgo: string;
  title: string;
  tags: string[];
  replies: number;
  views: string;
  isVerified?: boolean;
};

const discussions: Discussion[] = [
  {
    id: 1,
    author: "Marcus Chen",
    timeAgo: "il y a 2 heures",
    title: "Quel est le ROI attendu pour le projet 'Oasis Residency' sur 5 ans ?",
    tags: ["Immobilier", "Analyse"],
    replies: 64,
    views: "1.2k",
    isVerified: false,
  },
  {
    id: 2,
    author: "Sarah Jenkins",
    authorBadge: "Premium",
    timeAgo: "il y a 3 heures",
    title: "Quelqu'un a-t-il reçu son dividende trimestriel pour le London Logistics Hub ?",
    tags: ["Dividende", "Logistique"],
    replies: 15,
    views: "840",
    isVerified: true,
  },
  {
    id: 3,
    author: "Admin Amanaa",
    authorBadge: "Vérifié",
    timeAgo: "il y a 1h · 1m",
    title: "Annonce : Nouvelles fonctionnalités du marché secondaire le mois prochain !",
    tags: ["Plateforme"],
    replies: 104,
    views: "5.8k",
    isVerified: true,
  },
];

const categories = [
  { label: "Conseils Immobiliers", count: 46, color: "text-secondary" },
  { label: "Investissement Général", count: 131, color: "text-blue-500" },
  { label: "Support Plateforme", count: 18, color: "text-purple-500" },
];

const trending = [
  { text: "Comment évaluer les ROI dans une unité multi-projets à des divides", tag: "IMMOBILIER" },
  { text: "L'avenir du crowdfunding immobilier commercial en 2024", tag: "TENDANCE" },
  { text: "Implications fiscales pour les revenus sur le marché secondaire", tag: "FISCAL" },
];

const tagColors: Record<string, string> = {
  "Immobilier": "bg-primary/10 text-primary",
  "Analyse": "bg-blue-100 text-blue-700",
  "Dividende": "bg-secondary/10 text-secondary",
  "Logistique": "bg-green-100 text-green-700",
  "Plateforme": "bg-purple-100 text-purple-700",
};

type Tab = "Récent" | "Populaire" | "Sans réponses";

export default function CommunautePage() {
  const [activeTab, setActiveTab] = useState<Tab>("Récent");

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Dark Navbar */}
      <div className="bg-primary">
        <Navbar />
        {/* Hero */}
        <div className="pt-28 pb-10 px-6 md:px-12 lg:px-24">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Cercle Privé des Investisseurs</h1>
              <p className="text-gray-300 text-sm max-w-lg">
                Rejoignez la conversation avec des milliers d'investisseurs institutionnels et particuliers. Partagez vos analyses, discutez des projets et développez votre patrimoine ensemble.
              </p>
            </div>
            <div className="relative flex-shrink-0 w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher des sujets, des questions..."
                className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 flex-shrink-0 space-y-6">
            {/* New Discussion Button */}
            <button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors">
              <PlusCircle className="w-5 h-5" />
              Démarrer une Discussion
            </button>

            {/* Categories */}
            <div>
              <h3 className="text-xs uppercase tracking-widest font-bold text-gray-500 mb-4">Catégories</h3>
              <ul className="space-y-2">
                {categories.map((cat) => (
                  <li key={cat.label}>
                    <button className="w-full flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100 hover:border-primary/30 hover:shadow-sm transition-all text-sm">
                      <span className="font-medium text-primary">{cat.label}</span>
                      <span className={`font-bold text-xs ${cat.color} bg-gray-50 px-2 py-0.5 rounded-full`}>
                        {cat.count}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Trending Topics */}
            <div>
              <h3 className="text-xs uppercase tracking-widest font-bold text-gray-500 mb-4">Sujets Tendances</h3>
              <ul className="space-y-3">
                {trending.map((t, i) => (
                  <li key={i} className="group cursor-pointer">
                    <Link href="/communaute" className="text-xs text-gray-600 group-hover:text-primary transition-colors line-clamp-2 block mb-1">
                      {t.text}
                    </Link>
                    <span className="text-[10px] font-bold bg-secondary/10 text-secondary px-2 py-0.5 rounded">
                      {t.tag}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Discussions Feed */}
          <div className="flex-1">
            {/* Tabs */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-primary">Discussions Récentes</h2>
              <div className="flex bg-white rounded-lg border border-gray-200 overflow-hidden">
                {(["Récent", "Populaire", "Sans réponses"] as Tab[]).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 text-xs font-semibold transition-colors ${
                      activeTab === tab
                        ? "bg-primary text-white"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Discussion Cards */}
            <div className="space-y-4">
              {discussions.map((d) => (
                <div
                  key={d.id}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-primary/20 transition-all cursor-pointer"
                >
                  <div className="flex gap-4">
                    {/* Reply Count */}
                    <div className="flex-shrink-0 w-12 text-center">
                      <div className="text-2xl font-extrabold text-primary">{d.replies}</div>
                      <div className="text-xs text-gray-400">réponses</div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        {/* Avatar */}
                        <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                          {d.author.charAt(0)}
                        </div>
                        <span className="text-sm font-semibold text-gray-700">{d.author}</span>
                        {d.authorBadge && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            d.authorBadge === "Vérifié" ? "bg-primary text-white" : "bg-secondary text-white"
                          }`}>
                            {d.authorBadge}
                          </span>
                        )}
                        <span className="text-xs text-gray-400 ml-auto flex-shrink-0">{d.timeAgo}</span>
                      </div>

                      <h3 className="font-bold text-primary text-sm mb-3 leading-snug">{d.title}</h3>

                      {/* Tags & Meta */}
                      <div className="flex items-center flex-wrap gap-2">
                        {d.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${tagColors[tag] || "bg-gray-100 text-gray-600"}`}
                          >
                            {tag}
                          </span>
                        ))}
                        <span className="ml-auto flex items-center gap-1 text-xs text-gray-400">
                          <Eye className="w-3.5 h-3.5" /> {d.views} vues
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <button className="w-full mt-6 border border-gray-200 text-gray-600 hover:border-primary hover:text-primary font-semibold py-3 rounded-xl transition-colors text-sm">
              Charger plus de discussions
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
