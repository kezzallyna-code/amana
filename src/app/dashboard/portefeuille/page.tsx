"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, Plus, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";

const activeAssets = [
  { id: 1, title: "Einfluxi Boulanger Fines", category: "Immobilier Pro", image: "/real_estate.png", yield: "+12.4%", value: "400 000 € / 34 DA", positive: true },
  { id: 2, title: "QuantumVal Lab", category: "Tech", image: "/tech.png", yield: "+28.5%", value: "520 000 DA / 3.5", positive: true },
  { id: 3, title: "Vakui Luxury Spaces", category: "Immobilier", image: "/real_estate.png", yield: "+8.2%", value: "470 600 DA / 1.5", positive: true },
];

const historyRows = [
  { date: "12 Oct 2021", project: "EcoPower Résidence PARI", status: "En cours", statusColor: "bg-blue-100 text-blue-700", amount: "+ 2 520.40 Da", positive: true },
  { date: "04 Fév 2021", project: "QuantumVal Lab", status: "En cours", statusColor: "bg-blue-100 text-blue-700", amount: "159 000.00 DA", positive: true },
  { date: "17 Avr 2020", project: "Vakui Luxury Spaces", status: "Complété", statusColor: "bg-green-100 text-green-700", amount: "+ 5 000.00 Da", positive: true },
  { date: "14 Sep 2022", project: "Smart Logistics SARL", status: "En cours", statusColor: "bg-blue-100 text-blue-700", amount: "+ 10 000.00 DA", positive: true },
];

// Donut chart via SVG
function DonutChart() {
  const data = [
    { label: "Immobilier 50%", value: 50, color: "#033022" },
    { label: "40% AA", value: 40, color: "#d3a84b" },
    { label: "20%", value: 10, color: "#10b981" },
    { label: "Up à Bix 20%", value: 20, color: "#6366f1" },
  ];
  let cumulative = 0;
  const r = 36;
  const cx = 50;
  const cy = 50;
  const circumference = 2 * Math.PI * r;

  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 100 100" className="w-28 h-28 -rotate-90">
        {data.map((d, i) => {
          const dashArray = (d.value / 120) * circumference;
          const offset = -(cumulative / 120) * circumference;
          cumulative += d.value;
          return (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={d.color}
              strokeWidth="18" strokeDasharray={`${dashArray} ${circumference}`}
              strokeDashoffset={offset} />
          );
        })}
        <circle cx={cx} cy={cy} r="25" fill="white" />
      </svg>
      <div className="space-y-1.5">
        {data.map((d) => (
          <div key={d.label} className="flex items-center gap-2 text-[11px] text-gray-600">
            <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: d.color }}></div>
            {d.label}
          </div>
        ))}
      </div>
    </div>
  );
}

function EvolutionChart() {
  return (
    <svg viewBox="0 0 320 60" className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="evGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#033022" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#033022" stopOpacity="0.01" />
        </linearGradient>
      </defs>
      <path d="M0,50 L53,42 L107,38 L160,30 L213,22 L267,15 L320,8 L320,60 L0,60 Z" fill="url(#evGrad)" />
      <polyline fill="none" stroke="#033022" strokeWidth="2"
        points="0,50 53,42 107,38 160,30 213,22 267,15 320,8" />
    </svg>
  );
}

export default function PortefeuillePage() {
  const [historyFilter, setHistoryFilter] = useState("Tous");

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-primary">Mon Portefeuille</h1>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 border border-gray-200 text-gray-600 hover:border-primary hover:text-primary text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
            <Download className="w-4 h-4" /> Exporter Projets
          </button>
          <Link href="/projets" className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
            <Plus className="w-4 h-4" /> Invest
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Capital Investi", value: "1 Go", sub: "↑ 12% Annuels", positive: true },
          { label: "Bénéfices Générés", value: "184 350 DA", sub: "1.go sth", positive: true },
          { label: "Bénéfices Distribués", value: "420 140 DA", sub: "620 sth DA +2.1%", positive: true },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="text-[11px] text-gray-500 uppercase tracking-wide mb-1">{s.label}</div>
            <div className="text-xl font-extrabold text-primary">{s.value}</div>
            <div className="text-[10px] text-green-600 mt-0.5">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Chart + Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-primary text-sm">Évolution de la Valeur</h2>
            <div className="flex gap-1">
              {["3A", "1A", "6m", "3m", "1m"].map((p, i) => (
                <button key={p} className={`text-[10px] font-medium px-2.5 py-1 rounded-lg ${i === 1 ? "bg-primary text-white" : "text-gray-500 hover:bg-gray-50"}`}>{p}</button>
              ))}
            </div>
          </div>
          <div className="h-32">
            <EvolutionChart />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-bold text-primary text-sm mb-4">Répartition Chiffrée</h2>
          <DonutChart />
        </div>
      </div>

      {/* Active Assets */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-primary text-sm">Actifs Investis</h2>
          <Link href="/projets" className="text-xs text-secondary font-semibold hover:underline">Voir tout</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {activeAssets.map((a) => (
            <div key={a.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative h-36 overflow-hidden">
                <Image src={a.image} alt={a.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                <div className="absolute top-2 left-2 bg-white/90 text-primary text-[10px] font-bold px-2 py-0.5 rounded">
                  {a.category}
                </div>
                <div className={`absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded ${a.positive ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>
                  {a.yield}
                </div>
              </div>
              <div className="p-4">
                <div className="font-bold text-primary text-sm mb-1">{a.title}</div>
                <div className="text-xs text-gray-400">{a.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-primary text-sm">Historique d'Invest</h2>
          <div className="flex gap-1">
            {["Tous", "Actif", "Terminé"].map((f) => (
              <button
                key={f}
                onClick={() => setHistoryFilter(f)}
                className={`text-[11px] font-medium px-3 py-1.5 rounded-lg ${historyFilter === f ? "bg-primary text-white" : "text-gray-500 hover:bg-gray-50"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-gray-100">
              {["Date", "Projet", "Status", "Montant", ""].map((h) => (
                <th key={h} className="text-left text-[10px] font-bold text-gray-400 uppercase pb-3 pr-4">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {historyRows.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                <td className="py-3 pr-4 text-gray-400 whitespace-nowrap">{row.date}</td>
                <td className="py-3 pr-4 font-semibold text-primary">{row.project}</td>
                <td className="py-3 pr-4">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${row.statusColor}`}>{row.status}</span>
                </td>
                <td className={`py-3 pr-4 font-bold ${row.positive ? "text-green-600" : "text-red-500"}`}>{row.amount}</td>
                <td className="py-3">
                  {row.positive ? <ArrowUpRight className="w-4 h-4 text-green-500" /> : <ArrowDownRight className="w-4 h-4 text-red-500" />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="mt-4 text-xs text-secondary font-semibold hover:underline">Charger plus de transactions</button>
      </div>
    </div>
  );
}
