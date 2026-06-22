"use client";

import Link from "next/link";
import { Download, ShieldCheck } from "lucide-react";

// Portfolio Chart SVG (Line)
function PortfolioGrowthChart() {
  const points = [
    [0, 80], [30, 75], [60, 78], [90, 60], [120, 62], [150, 45], 
    [180, 40], [210, 38], [240, 25], [270, 22], [300, 10]
  ];
  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");

  return (
    <svg viewBox="0 0 300 100" className="w-full h-full" preserveAspectRatio="none">
      <path d={pathD} fill="none" stroke="#033022" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function DashboardInvestorPage() {
  return (
    <div className="p-6 lg:p-8 bg-gray-50/50 min-h-full">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-primary">Tableau de bord de l'investisseur</h1>
        <p className="text-gray-500 text-sm mt-1">Bienvenue, Sid Ali. Voici l'aperçu de votre patrimoine éthique.</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-gray-100 rounded-lg p-5 shadow-sm">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-2">TOTAL INVESTI</div>
          <div className="text-2xl font-extrabold text-primary mb-1">
            2 450 000 <span className="text-base text-gray-400">DA</span>
          </div>
          <div className="text-[10px] font-semibold text-green-600">↗ + 12% vs mois dernier</div>
        </div>
        <div className="bg-white border border-gray-100 rounded-lg p-5 shadow-sm">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-2">GAINS TOTAUX</div>
          <div className="text-2xl font-extrabold text-primary mb-1">
            184 200 <span className="text-base text-gray-400">DA</span>
          </div>
          <div className="text-[10px] font-semibold text-green-600">↗ Rendement cumulé</div>
        </div>
        <div className="bg-white border border-gray-100 rounded-lg p-5 shadow-sm">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-2">RENDEMENT ANNUEL</div>
          <div className="text-2xl font-extrabold text-secondary mb-1">
            7,52 <span className="text-base text-gray-400">%</span>
          </div>
          <div className="text-[10px] font-semibold text-gray-500">↗ Objectif: 8.00%</div>
        </div>
        <div className="bg-white border border-gray-100 rounded-lg p-5 shadow-sm flex flex-col justify-between">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-2">STATUT DU PORTEFEUILLE</div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-green-700" />
            </div>
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-green-100 text-green-700">★ Bon/Assuré</span>
          </div>
          <div className="text-[10px] font-semibold text-gray-500">Performances validés certifiés</div>
        </div>
      </div>

      {/* Active Investments Table */}
      <div className="bg-white border border-gray-100 rounded-lg shadow-sm mb-8 overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-gray-50">
          <h2 className="font-bold text-primary text-sm">Mes Investissements Actifs</h2>
          <button className="text-xs text-gray-500 font-semibold flex items-center gap-1 hover:text-primary transition-colors">
            Exporter le rapport <Download className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left font-bold text-gray-400 uppercase py-3 pl-5 pr-4 tracking-wider text-[10px]">ACTIF / PROJET</th>
                <th className="text-left font-bold text-gray-400 uppercase py-3 px-4 tracking-wider text-[10px]">CATÉGORIE</th>
                <th className="text-right font-bold text-gray-400 uppercase py-3 px-4 tracking-wider text-[10px]">INVESTI (DA)</th>
                <th className="text-right font-bold text-gray-400 uppercase py-3 px-4 tracking-wider text-[10px]">VALEUR ACT. (DA)</th>
                <th className="text-right font-bold text-gray-400 uppercase py-3 px-4 tracking-wider text-[10px]">RENDEMENT (%)</th>
                <th className="text-center font-bold text-gray-400 uppercase py-3 px-5 tracking-wider text-[10px]">STATUT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-3 pl-5 pr-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-400">🏢</div>
                    <div>
                      <div className="font-bold text-primary">AgriTech Ouest</div>
                      <div className="text-[10px] text-gray-400">Série A - Modernisation</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-bold">PME</span></td>
                <td className="py-3 px-4 text-right font-medium text-gray-600">850.000</td>
                <td className="py-3 px-4 text-right font-bold text-green-700">924.500</td>
                <td className="py-3 px-4 text-right font-bold text-green-600">+8,7%</td>
                <td className="py-3 px-5 text-center"><span className="text-[10px] font-bold px-2 py-0.5 rounded bg-green-100 text-green-700">Complété</span></td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-3 pl-5 pr-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-400">⚡</div>
                    <div>
                      <div className="font-bold text-primary">EcoSolar Oran</div>
                      <div className="text-[10px] text-gray-400">Infrastructures Durables</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-bold">S.E</span></td>
                <td className="py-3 px-4 text-right font-medium text-gray-600">1.200.000</td>
                <td className="py-3 px-4 text-right font-bold text-green-700">1.258.400</td>
                <td className="py-3 px-4 text-right font-bold text-green-600">+4,8%</td>
                <td className="py-3 px-5 text-center"><span className="text-[10px] font-bold px-2 py-0.5 rounded bg-green-100 text-green-700">Complété</span></td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-3 pl-5 pr-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-400">📦</div>
                    <div>
                      <div className="font-bold text-primary">Dz Logistics SaaS</div>
                      <div className="text-[10px] text-gray-400">E-commerce Distribution</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-bold">MICRO</span></td>
                <td className="py-3 px-4 text-right font-medium text-gray-600">400.000</td>
                <td className="py-3 px-4 text-right font-bold text-primary">451.200</td>
                <td className="py-3 px-4 text-right font-bold text-green-600">+12,8%</td>
                <td className="py-3 px-5 text-center"><span className="text-[10px] font-bold px-2 py-0.5 rounded bg-yellow-100 text-yellow-700">En attente</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-6 max-w-4xl mx-auto mb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-primary text-sm">Croissance du Portefeuille</h2>
          <div className="flex bg-gray-50 rounded p-1">
            {["6M", "YTD", "1A", "MAX"].map((f, i) => (
              <button key={f} className={`text-[10px] font-bold px-3 py-1 rounded ${i === 2 ? "bg-white text-primary shadow-sm" : "text-gray-400 hover:text-primary"}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="h-64 bg-gray-50/50 rounded-lg p-4 relative">
          <PortfolioGrowthChart />
          {/* Faint overlay icon like in the design */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
            <svg viewBox="0 0 24 24" className="w-32 h-32" fill="currentColor">
              <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm4 8h2v4H9v-4zm4-3h2v7h-2v-7zm4-5h2v12h-2V7z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Subtle Footer inside the main area matching the design */}
      <div className="mt-16 pt-8 border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="font-bold text-primary text-sm mb-3">Amanaa Invest</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              La première plateforme de crowdfunding éthique en Algérie, connectant les investisseurs conscients aux projets d'avenir.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-primary text-xs mb-3">Explorer</h3>
            <ul className="text-xs text-gray-500 space-y-2">
              <li><Link href="/projets" className="hover:text-primary">Projets Actifs</Link></li>
              <li><Link href="/centre-aide" className="hover:text-primary">Comment ça marche</Link></li>
              <li><Link href="/centre-aide" className="hover:text-primary">Notre Vision</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-primary text-xs mb-3">Ressources</h3>
            <ul className="text-xs text-gray-500 space-y-2">
              <li><Link href="/centre-aide" className="hover:text-primary">Centre d'aide</Link></li>
              <li><Link href="/communaute" className="hover:text-primary">Blog</Link></li>
              <li><Link href="/centre-aide" className="hover:text-primary">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-primary text-xs mb-3">Légal</h3>
            <ul className="text-xs text-gray-500 space-y-2">
              <li><Link href="/centre-aide" className="hover:text-primary">Mentions Légales</Link></li>
              <li><Link href="/centre-aide" className="hover:text-primary">Politique de Confidentialité</Link></li>
              <li><Link href="/centre-aide" className="hover:text-primary">Conditions d'Utilisation</Link></li>
              <li><Link href="/centre-aide" className="hover:text-primary">Réglementation COSOB</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-gray-100 text-center text-[10px] text-gray-400">
          © 2024 Amanaa Invest. Plateforme d'investissement éthique agréée. Les performances passées ne préjugent pas des performances futures.
        </div>
      </div>
    </div>
  );
}
