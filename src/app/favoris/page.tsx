"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Search, Trash2, TrendingUp, Clock, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Favori = {
  id: number;
  title: string;
  category: string;
  categoryBadge: string;
  image: string;
  progress: number;
  yield: string;
  duration: string;
  durationUnit: string;
};

const initialFavoris: Favori[] = [
  {
    id: 1,
    title: "Parc Solaire Sahara-1",
    category: "Énergie Solaire",
    categoryBadge: "Énergie Solaire",
    image: "/solar.png",
    progress: 75,
    yield: "12.5%",
    duration: "60",
    durationUnit: "mois",
  },
  {
    id: 2,
    title: "Oliveraie Connectée Biskra",
    category: "Agro-Tech",
    categoryBadge: "Agro-Tech",
    image: "/real_estate.png",
    progress: 42,
    yield: "9.2%",
    duration: "36",
    durationUnit: "mois",
  },
  {
    id: 3,
    title: "Centre d'Affaires El Aurassi",
    category: "Immobilier Pro",
    categoryBadge: "Immobilier Pro",
    image: "/tech.png",
    progress: 89,
    yield: "7.8%",
    duration: "48",
    durationUnit: "mois",
  },
];

export default function FavorisPage() {
  const [favoris, setFavoris] = useState(initialFavoris);
  const [search, setSearch] = useState("");

  const filtered = favoris.filter((f) =>
    f.title.toLowerCase().includes(search.toLowerCase()) ||
    f.category.toLowerCase().includes(search.toLowerCase())
  );

  const removeFavori = (id: number) => {
    setFavoris(favoris.filter((f) => f.id !== id));
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="bg-primary">
        <Navbar />
        <div className="pt-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
          <Link href="/dashboard" className="hover:text-primary transition-colors">Tableau de Bord</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-primary font-semibold">Mes Favoris</span>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">Mes Favoris</h1>
            <p className="text-gray-500 text-sm max-w-lg">
              Retrouvez ici les projets d'investissement éthiques que vous avez sélectionnés pour suivre leur évolution ou finaliser votre participation.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64 flex-shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
            />
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="text-center py-24">
            <Heart className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-400 mb-2">Aucun favori trouvé</h2>
            <p className="text-gray-400 text-sm mb-6">Explorez nos projets et ajoutez-les à vos favoris.</p>
            <Link href="/projets" className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-8 rounded-xl transition-colors">
              Explorer les projets
            </Link>
          </div>
        )}

        {/* Grid */}
        {filtered.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((f) => (
              <div key={f.id} className="bg-white rounded-2xl overflow-hidden shadow border border-gray-100 flex flex-col group hover:shadow-lg transition-shadow">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={f.image}
                    alt={f.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
                  {/* Category */}
                  <div className="absolute top-3 left-3 bg-primary/90 text-white text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wide">
                    {f.categoryBadge}
                  </div>
                  {/* Heart button */}
                  <button
                    onClick={() => removeFavori(f.id)}
                    className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow transition-colors group/heart"
                    aria-label="Retirer des favoris"
                  >
                    <Heart className="w-4 h-4 text-red-500 fill-red-500 group-hover/heart:scale-110 transition-transform" />
                  </button>
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-base font-bold text-primary mb-1 leading-snug">{f.title}</h3>
                  <p className="text-xs text-gray-400 mb-4">Financement</p>

                  {/* Progress */}
                  <div className="mb-5">
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-gray-500">Financement</span>
                      <span className="font-bold text-primary">{f.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all ${f.progress >= 80 ? "bg-secondary" : "bg-primary"}`}
                        style={{ width: `${f.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-background rounded-lg p-3">
                      <div className="flex items-center gap-1 text-[10px] text-gray-400 uppercase mb-1">
                        <TrendingUp className="w-3 h-3" /> Rendement
                      </div>
                      <div className="text-sm font-bold text-primary">{f.yield} <span className="text-[10px] text-gray-400">/an</span></div>
                    </div>
                    <div className="bg-background rounded-lg p-3">
                      <div className="flex items-center gap-1 text-[10px] text-gray-400 uppercase mb-1">
                        <Clock className="w-3 h-3" /> Durée
                      </div>
                      <div className="text-sm font-bold text-primary">{f.duration} <span className="text-[10px] text-gray-400">{f.durationUnit}</span></div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-auto flex gap-2">
                    <Link
                      href={`/projets/${f.id}/investir`}
                      className="flex-1 bg-primary hover:bg-primary-dark text-white text-sm font-semibold py-2.5 rounded-xl text-center transition-colors"
                    >
                      Investir
                    </Link>
                    <button
                      onClick={() => removeFavori(f.id)}
                      className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-xl hover:border-red-300 hover:bg-red-50 transition-colors group/del"
                      aria-label="Supprimer"
                    >
                      <Trash2 className="w-4 h-4 text-gray-400 group-hover/del:text-red-500 transition-colors" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Browse more CTA */}
        {filtered.length > 0 && (
          <div className="mt-12 text-center">
            <Link href="/projets" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-secondary transition-colors text-sm">
              Explorer d'autres opportunités <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
