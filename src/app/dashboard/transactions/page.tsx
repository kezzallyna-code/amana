import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, Shield, Eye, ArrowDownRight, ArrowUpRight, Search, FileText, CheckCircle, XCircle } from "lucide-react";

const transactions = [
  { id: "#TR-4920", name: "Jean-Marc Dupont", role: "Investisseur Premium", project: "Résidence Émeraude", amount: "5 000.00 DA", type: "Investissement", typeColor: "text-green-700 bg-green-100", date: "12/10/2023 14:30", status: "Validé", statusIcon: CheckCircle, statusColor: "text-green-600" },
  { id: "#TR-4921", name: "Sophie Laurent", role: "Investisseur Classique", project: "—", amount: "1 250.00 DA", type: "Retrait", typeColor: "text-orange-700 bg-orange-100", date: "12/10/2023 15:10", status: "En attente", statusIcon: Clock, statusColor: "text-orange-500", actions: true },
  { id: "#TR-4922", name: "Thomas Leroy", role: "Investisseur Premium", project: "Solaire Sud Phase 2", amount: "15 000.00 DA", type: "Dépôt", typeColor: "text-blue-700 bg-blue-100", date: "11/10/2023 09:20", status: "Annulé", statusIcon: XCircle, statusColor: "text-red-500" },
  { id: "#TR-4923", name: "Karima Benali", role: "Investisseur Classique", project: "Urban Loft Paris", amount: "2 500.00 DA", type: "Investissement", typeColor: "text-green-700 bg-green-100", date: "11/10/2023 18:45", status: "Validé", statusIcon: CheckCircle, statusColor: "text-green-600" },
];

// Helper icon
function Clock(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export default function TransactionsPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary mb-2">Gestion des Transactions</h1>
        <p className="text-gray-500 text-sm">Supervisez et validez l'ensemble des flux financiers de la plateforme.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-primary" />
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700">+18%</span>
          </div>
          <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Volume Total</div>
          <div className="text-xl font-extrabold text-primary">12.8M DA</div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center mb-2">
            <FileText className="w-4 h-4 text-orange-500" />
          </div>
          <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Transactions en Attente</div>
          <div className="text-xl font-extrabold text-orange-500">24</div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center mb-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
          </div>
          <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Retraits Validés</div>
          <div className="text-xl font-extrabold text-primary">450k DA</div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center mb-2">
            <Building2 className="w-4 h-4 text-secondary" />
          </div>
          <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Frais Plateforme</div>
          <div className="text-xl font-extrabold text-primary">125k DA</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-t-2xl border-x border-t border-gray-100 p-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Rechercher</label>
            <input type="text" placeholder="ID, Utilisateur, Projet..." className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Type</label>
            <select className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30">
              <option>Tous les types</option>
              <option>Investissement</option>
              <option>Dépôt</option>
              <option>Retrait</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Statut</label>
            <select className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30">
              <option>Tous les statuts</option>
              <option>Validé</option>
              <option>En attente</option>
              <option>Annulé</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Période</label>
            <select className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30">
              <option>Derniers 30 jours</option>
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-4">
          <button className="border border-gray-200 text-gray-600 hover:border-primary hover:text-primary text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors">Réinitialiser</button>
          <button className="bg-primary hover:bg-primary-dark text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" /> Exporter
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-b-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="text-left font-bold text-gray-500 py-4 pl-6 pr-4">Référence</th>
                <th className="text-left font-bold text-gray-500 py-4 px-4">Utilisateur</th>
                <th className="text-left font-bold text-gray-500 py-4 px-4">Projet</th>
                <th className="text-left font-bold text-gray-500 py-4 px-4">Montant</th>
                <th className="text-left font-bold text-gray-500 py-4 px-4">Type</th>
                <th className="text-left font-bold text-gray-500 py-4 px-4">Date</th>
                <th className="text-left font-bold text-gray-500 py-4 px-4">Statut</th>
                <th className="text-center font-bold text-gray-500 py-4 pr-6 pl-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {transactions.map((tr) => (
                <tr key={tr.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 pl-6 pr-4 font-bold text-primary">{tr.id}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">{tr.name.charAt(0)}</div>
                      <div>
                        <div className="font-semibold text-primary text-[11px]">{tr.name}</div>
                        <div className="text-[9px] text-gray-400">{tr.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{tr.project}</td>
                  <td className={`py-4 px-4 font-bold ${tr.type === "Retrait" ? "text-orange-500" : "text-green-600"}`}>
                    {tr.amount}
                  </td>
                  <td className="py-4 px-4">
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${tr.typeColor}`}>{tr.type}</span>
                  </td>
                  <td className="py-4 px-4 text-gray-400 text-[11px]">{tr.date}</td>
                  <td className="py-4 px-4">
                    <div className={`flex items-center gap-1 font-semibold ${tr.statusColor}`}>
                      <tr.statusIcon className="w-3.5 h-3.5" /> {tr.status}
                    </div>
                  </td>
                  <td className="py-4 pr-6 pl-4">
                    <div className="flex justify-center gap-2">
                      {tr.actions && (
                        <>
                          <button className="text-green-500 hover:text-green-600"><CheckCircle className="w-4 h-4" /></button>
                          <button className="text-red-500 hover:text-red-600"><XCircle className="w-4 h-4" /></button>
                        </>
                      )}
                      <button className="text-gray-400 hover:text-primary"><Eye className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <div>Affichage de 1 à 10 sur 248 transactions</div>
          <div className="flex items-center gap-1">
            <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 text-gray-400">{"<"}</button>
            <button className="w-7 h-7 flex items-center justify-center rounded bg-primary text-white font-bold">1</button>
            <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 text-gray-600 font-medium">2</button>
            <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 text-gray-600 font-medium">3</button>
            <span className="px-1">...</span>
            <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 text-gray-600 font-medium">25</button>
            <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 text-gray-400">{">"}</button>
          </div>
        </div>
      </div>
      
      <div className="text-center mt-10">
        <span className="text-[10px] text-gray-300 font-bold tracking-widest uppercase">Amanaa Invest © 2024 — Interface d'administration sécurisée</span>
      </div>
    </div>
  );
}

function DollarSign(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function Building2(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  );
}
