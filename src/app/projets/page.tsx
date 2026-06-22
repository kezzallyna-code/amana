"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Filter, TrendingUp, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { projects } from "@/data/projects";

const statusColors: Record<string, string> = {
  "Financé": "bg-primary text-white",
  "En Vedette": "bg-secondary text-white",
  "Urgent": "bg-red-500 text-white",
};

const riskColors: Record<string, string> = {
  "Faible": "text-green-600 bg-green-50",
  "Modéré": "text-yellow-600 bg-yellow-50",
  "Élevé": "text-red-600 bg-red-50",
};

export default function ProjetsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");
  const [risk, setRisk] = useState("Tout Risque");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = ["Toutes", "Immobilier", "Énergie Renouvelable", "Tech"];
  const risks = ["Tout Risque", "Faible", "Modéré", "Élevé"];

  const filtered = projects.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "Toutes" || p.category === category;
    const matchRisk = risk === "Tout Risque" || p.risk === risk;
    return matchSearch && matchCat && matchRisk;
  });

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Navbar with primary bg */}
      <div className="bg-primary">
        <Navbar />
        <div className="pt-28 pb-8 px-6 md:px-12 lg:px-24">
          <p className="text-secondary text-xs uppercase tracking-widest font-bold mb-1">Opportunités d'Investissement</p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-[56px] z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-4 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Filter className="w-4 h-4" />
            RECHERCHER DES PROJETS
          </div>
          {/* Search */}
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Ex. projets, catégories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
            />
          </div>
          {/* Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition bg-white"
          >
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          {/* Risk */}
          <select
            value={risk}
            onChange={(e) => setRisk(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition bg-white"
          >
            {risks.map((r) => <option key={r}>{r}</option>)}
          </select>
          <button className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors flex items-center gap-2">
            <Search className="w-4 h-4" /> Filtrer
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-500">Aucun projet trouvé pour ces critères.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <div key={project.id} className="bg-white rounded-xl overflow-hidden shadow border border-gray-100 flex flex-col group hover:shadow-lg transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Category + Status badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-white/90 text-primary text-xs font-bold px-2.5 py-1 rounded">
                      {project.category === "Énergie Renouvelable" ? "ÉNERGIE VERTE" : project.category.toUpperCase()}
                    </span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded ${statusColors[project.status]}`}>
                      {project.status.toUpperCase()}
                    </span>
                  </div>
                  {/* Risk badge */}
                  <div className="absolute top-3 right-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${riskColors[project.risk]}`}>
                      Risque {project.risk}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-base font-bold text-primary mb-1">{project.title}</h3>
                  <p className="text-gray-500 text-xs mb-4 line-clamp-2">{project.description}</p>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-gray-500">Financé: <span className="font-semibold text-primary">{project.invested}</span></span>
                      <span className="font-bold text-primary">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="bg-primary h-1.5 rounded-full transition-all" style={{ width: `${project.progress}%` }}></div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="bg-background rounded-lg p-2.5">
                      <div className="flex items-center gap-1 text-xs text-gray-500 mb-0.5">
                        <TrendingUp className="w-3 h-3" /> INVEST MIN
                      </div>
                      <div className="text-xs font-bold text-primary">{project.goal}</div>
                    </div>
                    <div className="bg-background rounded-lg p-2.5">
                      <div className="flex items-center gap-1 text-xs text-gray-500 mb-0.5">
                        <TrendingUp className="w-3 h-3" /> REND. ESTIMÉ
                      </div>
                      <div className="text-xs font-bold text-primary">{project.yield}</div>
                    </div>
                    <div className="bg-background rounded-lg p-2.5 col-span-2">
                      <div className="flex items-center gap-1 text-xs text-gray-500 mb-0.5">
                        <Clock className="w-3 h-3" /> DURÉE
                      </div>
                      <div className="text-xs font-bold text-primary">{project.duration}</div>
                    </div>
                  </div>

                  <Link href={`/projets/${project.id}`} className="mt-auto text-center w-full border border-primary text-primary hover:bg-primary hover:text-white text-sm font-semibold py-2.5 rounded-lg transition-colors">
                    Voir les détails
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between mt-12">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            className="flex items-center gap-2 border border-gray-200 text-gray-600 hover:border-primary hover:text-primary text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Précédent
          </button>
          <div className="flex gap-2">
            {[1, 2, 3, "...", 8].map((p, i) => (
              <button
                key={i}
                onClick={() => typeof p === "number" && setCurrentPage(p)}
                className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${currentPage === p
                    ? "bg-primary text-white"
                    : "border border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
                  }`}
              >
                {p}
              </button>
            ))}
          </div>
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            className="flex items-center gap-2 border border-gray-200 text-gray-600 hover:border-primary hover:text-primary text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Suivant <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Propose Project CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/inscription"
            className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-hover text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg"
          >
            Proposez votre projet
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
