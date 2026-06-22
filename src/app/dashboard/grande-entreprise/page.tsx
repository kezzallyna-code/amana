import Link from "next/link";
import Image from "next/image";
import { FileText, Download, TrendingUp, ChevronRight, ArrowRight } from "lucide-react";

const documents = [
  { title: "Rapport Annuel de Croissance 2023", date: "Publié le 15 Décembre 2023 · 12.4 MB", icon: "📊" },
  { title: "Analyse Trimestrielle Q4", date: "Publié le 10 Janvier 2024 · 8.2 MB", icon: "📈" },
  { title: "Stratégie d'Investissement 2024-2026", date: "Document confidentiel · 6.1 MB", icon: "🔒" },
];

const advisors = [
  { name: "Sarah Benali", role: "Portefeuille", avatar: "S" },
  { name: "Marc Lefebvre", role: "Finance", avatar: "M" },
];

function PerformanceChart() {
  return (
    <div className="flex items-end gap-1.5 h-24">
      {[30, 45, 55, 40, 60, 75, 65, 80, 70, 90, 85, 95].map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-sm"
          style={{
            height: `${h}%`,
            backgroundColor: i >= 9 ? "#033022" : "#d3a84b",
            opacity: 0.7 + i * 0.03,
          }}
        />
      ))}
    </div>
  );
}

export default function GrandeEntreprisePage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MAIN */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-widest bg-secondary/10 px-3 py-1 rounded-full">
                  Investissement Institutionnel
                </span>
                <h1 className="text-2xl md:text-3xl font-bold text-primary mt-4 mb-3 leading-tight">
                  Investissez dans l'Excellence des Grandes Entreprises
                </h1>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Accédez à des opportunités exclusives au sein des leaders de l'industrie. Amanaa Invest sécurise votre primo-accès à travers des participations stratégiques dans des corporations à forte capitalisation, alliant stabilité historique et croissance pérenne.
                </p>
                <div className="flex gap-3">
                  <button className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors flex items-center gap-2">
                    Investir + <ChevronRight className="w-4 h-4" />
                  </button>
                  <button className="border border-gray-200 text-gray-600 hover:border-primary hover:text-primary text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors">
                    Consulter les Rapports
                  </button>
                </div>
              </div>
              <div className="relative w-full md:w-44 h-36 rounded-xl overflow-hidden flex-shrink-0">
                <Image src="/tech.png" alt="Grande Entreprise" fill className="object-cover" />
                <div className="absolute bottom-2 right-2 bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded">+6.2% Rendement Moyen</div>
              </div>
            </div>
          </div>

          {/* Stats + Chart */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 col-span-1">
              <div className="text-[10px] text-gray-400 uppercase mb-2">Stabilité</div>
              <div className="text-2xl font-extrabold text-primary">AAA+</div>
              <div className="text-xs text-gray-400 mt-1">Indice de confiance global</div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 col-span-1">
              <div className="text-[10px] text-gray-400 uppercase mb-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> Prévisions
              </div>
              <div className="text-2xl font-extrabold text-primary">9.5% – 12%</div>
              <div className="text-xs text-gray-400 mt-1">Rendement annuel prévu</div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 col-span-1">
              <div className="flex items-center justify-between mb-3">
                <div className="text-[10px] text-gray-400 uppercase">Performance actifs</div>
                <span className="text-[9px] font-bold bg-green-100 text-green-700 px-1.5 py-0.5 rounded">EN DIRECT</span>
              </div>
              <div className="text-[10px] text-gray-400 mb-2">Évolution des 12 derniers mois</div>
              <PerformanceChart />
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-primary text-sm">Data Room & Rapports</h2>
              <button className="text-gray-400 hover:text-primary transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
                </svg>
              </button>
            </div>
            <div className="space-y-3">
              {documents.map((doc, i) => (
                <div key={i} className="flex items-center gap-4 p-3.5 border border-gray-100 rounded-xl hover:border-primary/20 hover:bg-gray-50/50 transition-all cursor-pointer group">
                  <span className="text-2xl">{doc.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-primary truncate">{doc.title}</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">{doc.date}</div>
                  </div>
                  <Download className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors flex-shrink-0" />
                </div>
              ))}
            </div>
            <button className="mt-4 text-xs text-secondary font-semibold flex items-center gap-1 hover:underline">
              Voir tous les documents archivés <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-4">
          {/* Immediate Opportunity */}
          <div className="bg-primary rounded-2xl p-5 text-white">
            <div className="text-[10px] font-bold text-secondary uppercase tracking-widest mb-3">Opportunité Immédiate</div>
            <h3 className="font-bold text-base mb-2 leading-snug">Consortium Aéroport M-G-12</h3>
            <p className="text-xs text-gray-300 mb-5">Entrée limitée sur des obligations à coupon de 8.5% /an</p>
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="bg-white/10 rounded-lg p-3">
                <div className="text-[9px] text-gray-400 uppercase mb-1">Mise</div>
                <div className="text-sm font-bold">50 000 €</div>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <div className="text-[9px] text-gray-400 uppercase mb-1">Durée</div>
                <div className="text-sm font-bold">36 Mois</div>
              </div>
            </div>
            <button className="w-full bg-secondary hover:bg-secondary-hover text-white font-semibold py-3 rounded-xl transition-colors text-sm">
              Demander une étude
            </button>
          </div>

          {/* Advisors */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-primary text-sm mb-4">Nos Crédités</h3>
            <div className="space-y-3">
              {advisors.map((a) => (
                <div key={a.name} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary border border-primary/20">
                    {a.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-primary">{a.name}</div>
                    <div className="text-[11px] text-gray-400">{a.role}</div>
                  </div>
                  <div className="ml-auto">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
