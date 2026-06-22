"use client";

import { useState, useEffect } from "react";
import { CheckCircle, XCircle, RefreshCcw } from "lucide-react";

type PaymentStatus = "En attente" | "Validé" | "Échoué" | "Remboursé";
type PaymentType = "Abonnement" | "Investissement";

interface MockPayment {
  id: string;
  user: string;
  type: PaymentType;
  amount: number;
  date: string;
  status: PaymentStatus;
}

const initialPayments: MockPayment[] = [
  { id: "TXN-001", user: "Karim Z.", type: "Abonnement", amount: 3950, date: "2024-05-10", status: "Validé" },
  { id: "TXN-002", user: "Sarah M.", type: "Investissement", amount: 500000, date: "2024-05-12", status: "En attente" },
  { id: "TXN-003", user: "Amine K.", type: "Abonnement", amount: 1950, date: "2024-05-13", status: "Échoué" },
];

export default function AdminPayments() {
  const [payments, setPayments] = useState<MockPayment[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("admin_mock_payments");
    if (stored) {
      setPayments(JSON.parse(stored));
    } else {
      setPayments(initialPayments);
      localStorage.setItem("admin_mock_payments", JSON.stringify(initialPayments));
    }
  }, []);

  const updatePayment = (id: string, updates: Partial<MockPayment>) => {
    const updated = payments.map(p => p.id === id ? { ...p, ...updates } : p);
    setPayments(updated);
    localStorage.setItem("admin_mock_payments", JSON.stringify(updated));
  };

  const getStatusBadge = (status: PaymentStatus) => {
    switch(status) {
      case "En attente": return <span className="px-2 py-1 text-xs font-semibold bg-amber-100 text-amber-800 rounded-full">En attente</span>;
      case "Validé": return <span className="px-2 py-1 text-xs font-semibold bg-emerald-100 text-emerald-800 rounded-full">Validé</span>;
      case "Échoué": return <span className="px-2 py-1 text-xs font-semibold bg-red-100 text-red-800 rounded-full">Échoué</span>;
      case "Remboursé": return <span className="px-2 py-1 text-xs font-semibold bg-slate-100 text-slate-800 rounded-full">Remboursé</span>;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <h2 className="text-lg font-bold text-slate-800">Transactions et Paiements</h2>
        <p className="text-sm text-slate-500">Suivi des flux financiers (abonnements et engagements d'investissement).</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">ID Transaction</th>
              <th className="px-6 py-4">Utilisateur</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Montant (DA)</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Statut</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {payments.map(p => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-mono text-xs text-slate-500">{p.id}</td>
                <td className="px-6 py-4 font-medium text-slate-800">{p.user}</td>
                <td className="px-6 py-4 text-slate-600">{p.type}</td>
                <td className="px-6 py-4 font-bold text-slate-800">{p.amount.toLocaleString()}</td>
                <td className="px-6 py-4 text-slate-600">{p.date}</td>
                <td className="px-6 py-4">{getStatusBadge(p.status)}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {p.status === "En attente" && (
                      <>
                        <button onClick={() => updatePayment(p.id, { status: "Validé" })} className="p-1.5 text-slate-400 hover:text-emerald-600 transition-colors" title="Valider">
                          <CheckCircle className="w-5 h-5" />
                        </button>
                        <button onClick={() => updatePayment(p.id, { status: "Échoué" })} className="p-1.5 text-slate-400 hover:text-red-600 transition-colors" title="Refuser">
                          <XCircle className="w-5 h-5" />
                        </button>
                      </>
                    )}
                    {p.status === "Validé" && (
                      <button onClick={() => updatePayment(p.id, { status: "Remboursé" })} className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors" title="Rembourser">
                        <RefreshCcw className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
