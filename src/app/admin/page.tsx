"use client";

import Link from "next/link";
import { Users, Briefcase, PlusCircle, CheckCircle, Clock, FileText, Download, PlayCircle, Eye, AlertTriangle } from "lucide-react";

export default function AdminOverview() {
  const kpis = [
    { title: "Utilisateurs totaux", value: "1 248", trend: "+24 ce mois" },
    { title: "Investisseurs", value: "980", trend: "+15 ce mois" },
    { title: "Porteurs de projet", value: "268", trend: "+9 ce mois" },
    { title: "Projets en attente", value: "12", trend: "Action requise" },
    { title: "Projets publiés", value: "154", trend: "+3 cette semaine" },
    { title: "Abonnements Base", value: "142", trend: "Actifs" },
    { title: "Abonnements Premium", value: "85", trend: "Actifs" },
    { title: "Revenus mensuels", value: "612 500", suffix: " DA", trend: "+12% vs mois dernier" },
    { title: "Rendez-vous", value: "8", trend: "En attente" },
    { title: "Transactions", value: "5", trend: "En attente de validation" },
  ];

  return (
    <div className="p-6 lg:p-8 bg-gray-50/50 min-h-full">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-primary">Tableau de bord administrateur</h1>
        <p className="text-gray-500 text-sm mt-1">Bienvenue, Administrateur. Voici l’aperçu de la gestion de la plateforme.</p>
      </div>

      {/* Stats Row (Bento Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white border border-gray-100 rounded-lg p-5 shadow-sm">
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-2">{kpi.title}</div>
            <div className="text-2xl font-extrabold text-primary mb-1">
              {kpi.value} {kpi.suffix && <span className="text-base text-gray-400">{kpi.suffix}</span>}
            </div>
            <div className="text-[10px] font-semibold text-gray-500">{kpi.trend}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Panel 1: Actions rapides */}
        <div className="bg-white border border-gray-100 rounded-lg shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-5 border-b border-gray-50">
            <h2 className="font-bold text-primary text-sm">Actions rapides</h2>
          </div>
          <div className="p-2 flex-1">
            <ul className="space-y-1">
              <li>
                <Link href="/admin/projets" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-sm font-medium text-slate-700">
                  <CheckCircle className="w-5 h-5 text-emerald-600" /> Valider les projets en attente
                </Link>
              </li>
              <li>
                <Link href="/admin/abonnements" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-sm font-medium text-slate-700">
                  <PlayCircle className="w-5 h-5 text-blue-600" /> Gérer les abonnements
                </Link>
              </li>
              <li>
                <Link href="/admin/paiements" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-sm font-medium text-slate-700">
                  <FileText className="w-5 h-5 text-indigo-600" /> Voir les paiements
                </Link>
              </li>
              <li>
                <Link href="/admin/rendez-vous" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-sm font-medium text-slate-700">
                  <Clock className="w-5 h-5 text-orange-500" /> Gérer les rendez-vous
                </Link>
              </li>
              <li>
                <Link href="/admin/moderation" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-sm font-medium text-slate-700">
                  <AlertTriangle className="w-5 h-5 text-red-500" /> Voir les signalements
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Panel 2: Activité récente */}
        <div className="bg-white border border-gray-100 rounded-lg shadow-sm overflow-hidden flex flex-col lg:col-span-2">
          <div className="flex items-center justify-between p-5 border-b border-gray-50">
            <h2 className="font-bold text-primary text-sm">Activité récente</h2>
          </div>
          <div className="p-5 flex-1">
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 group-[.is-active]:bg-emerald-100 text-slate-500 group-[.is-active]:text-emerald-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <Users className="w-5 h-5" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-100 shadow-sm">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-slate-800 text-xs">Nouvel investisseur inscrit</div>
                    <time className="text-[10px] text-slate-500">Il y a 5 min</time>
                  </div>
                  <div className="text-xs text-slate-600">Karim Z. a rejoint la plateforme.</div>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 group-[.is-active]:bg-blue-100 text-slate-500 group-[.is-active]:text-blue-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <PlusCircle className="w-5 h-5" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-100 shadow-sm">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-slate-800 text-xs">Projet soumis pour validation</div>
                    <time className="text-[10px] text-slate-500">Il y a 20 min</time>
                  </div>
                  <div className="text-xs text-slate-600">"GreenTech Oran" attend d'être approuvé.</div>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 group-[.is-active]:bg-yellow-100 text-slate-500 group-[.is-active]:text-yellow-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-100 shadow-sm">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-slate-800 text-xs">Abonnement Premium activé</div>
                    <time className="text-[10px] text-slate-500">Il y a 1h</time>
                  </div>
                  <div className="text-xs text-slate-600">Un porteur de projet a souscrit au plan Premium.</div>
                </div>
              </div>
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-100 shadow-sm opacity-70 hover:opacity-100 transition-opacity">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-slate-800 text-xs">Rendez-vous demandé</div>
                    <time className="text-[10px] text-slate-500">Il y a 2h</time>
                  </div>
                  <div className="text-xs text-slate-600">Pour le projet "Ferme Solaire".</div>
                </div>
              </div>
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-100 shadow-sm opacity-70 hover:opacity-100 transition-opacity">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-slate-800 text-xs">Paiement en attente de validation</div>
                    <time className="text-[10px] text-slate-500">Il y a 3h</time>
                  </div>
                  <div className="text-xs text-slate-600">Transaction TXN-002 de 500 000 DA.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Panel 3: Projets nécessitant une action (matching Mes Investissements Actifs) */}
      <div className="bg-white border border-gray-100 rounded-lg shadow-sm mb-8 overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-gray-50">
          <h2 className="font-bold text-primary text-sm">Projets nécessitant une action</h2>
          <button className="text-xs text-gray-500 font-semibold flex items-center gap-1 hover:text-primary transition-colors">
            Voir tout <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left font-bold text-gray-400 uppercase py-3 pl-5 pr-4 tracking-wider text-[10px]">PROJET</th>
                <th className="text-left font-bold text-gray-400 uppercase py-3 px-4 tracking-wider text-[10px]">PORTEUR</th>
                <th className="text-left font-bold text-gray-400 uppercase py-3 px-4 tracking-wider text-[10px]">CATÉGORIE</th>
                <th className="text-left font-bold text-gray-400 uppercase py-3 px-4 tracking-wider text-[10px]">PLAN</th>
                <th className="text-left font-bold text-gray-400 uppercase py-3 px-4 tracking-wider text-[10px]">DATE</th>
                <th className="text-center font-bold text-gray-400 uppercase py-3 px-4 tracking-wider text-[10px]">STATUT</th>
                <th className="text-right font-bold text-gray-400 uppercase py-3 px-5 tracking-wider text-[10px]">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-3 pl-5 pr-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-400">⚡</div>
                    <div>
                      <div className="font-bold text-primary">Ferme Solaire Aurès</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 font-medium text-slate-600">Karim Z.</td>
                <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-bold">Énergie</span></td>
                <td className="py-3 px-4"><span className="px-2 py-0.5 rounded border border-yellow-200 bg-yellow-50 text-yellow-700 text-[10px] font-bold">Premium</span></td>
                <td className="py-3 px-4 text-slate-500">2024-05-10</td>
                <td className="py-3 px-4 text-center"><span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">En attente</span></td>
                <td className="py-3 px-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="text-emerald-600 hover:text-emerald-700 font-bold px-2 py-1 bg-emerald-50 rounded transition-colors text-[10px]">Approuver</button>
                    <button className="text-red-600 hover:text-red-700 font-bold px-2 py-1 bg-red-50 rounded transition-colors text-[10px]">Refuser</button>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-3 pl-5 pr-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-400">🌱</div>
                    <div>
                      <div className="font-bold text-primary">GreenTech Oran</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 font-medium text-slate-600">Sarah M.</td>
                <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-bold">Technologie</span></td>
                <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-bold">Base</span></td>
                <td className="py-3 px-4 text-slate-500">2024-05-12</td>
                <td className="py-3 px-4 text-center"><span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">En attente</span></td>
                <td className="py-3 px-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="text-emerald-600 hover:text-emerald-700 font-bold px-2 py-1 bg-emerald-50 rounded transition-colors text-[10px]">Approuver</button>
                    <button className="text-red-600 hover:text-red-700 font-bold px-2 py-1 bg-red-50 rounded transition-colors text-[10px]">Refuser</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
