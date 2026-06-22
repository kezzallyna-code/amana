"use client";

import { useState, useEffect } from "react";
import { PlayCircle, PauseCircle, ArrowUpCircle, ArrowDownCircle } from "lucide-react";

type SubStatus = "Actif" | "Suspendu";
type SubPlan = "Base" | "Premium";

interface MockSubscription {
  id: string;
  user: string;
  plan: SubPlan;
  status: SubStatus;
  startDate: string;
  renewalDate: string;
}

const initialSubs: MockSubscription[] = [
  { id: "s1", user: "Karim Z. (Porteur)", plan: "Premium", status: "Actif", startDate: "2024-05-10", renewalDate: "2024-06-10" },
  { id: "s2", user: "Sarah M. (Investisseur)", plan: "Base", status: "Actif", startDate: "2024-05-12", renewalDate: "2024-06-12" },
  { id: "s3", user: "Amine K. (Porteur)", plan: "Base", status: "Suspendu", startDate: "2024-04-01", renewalDate: "2024-05-01" },
];

export default function AdminSubscriptions() {
  const [subs, setSubs] = useState<MockSubscription[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("admin_mock_subs");
    if (stored) {
      setSubs(JSON.parse(stored));
    } else {
      setSubs(initialSubs);
      localStorage.setItem("admin_mock_subs", JSON.stringify(initialSubs));
    }
  }, []);

  const updateSub = (id: string, updates: Partial<MockSubscription>) => {
    const updated = subs.map(s => s.id === id ? { ...s, ...updates } : s);
    setSubs(updated);
    localStorage.setItem("admin_mock_subs", JSON.stringify(updated));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <h2 className="text-lg font-bold text-slate-800">Gestion des Abonnements</h2>
        <p className="text-sm text-slate-500">Supervisez les forfaits Base et Premium des utilisateurs.</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">Utilisateur</th>
              <th className="px-6 py-4">Forfait Actuel</th>
              <th className="px-6 py-4">Statut</th>
              <th className="px-6 py-4">Date de début</th>
              <th className="px-6 py-4">Date de renouvellement</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {subs.map(s => (
              <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-800">{s.user}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-md ${s.plan === 'Premium' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' : 'bg-slate-100 text-slate-700'}`}>
                    {s.plan}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${s.status === 'Actif' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                    {s.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600">{s.startDate}</td>
                <td className="px-6 py-4 text-slate-600">{s.renewalDate}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {s.status === "Suspendu" ? (
                      <button onClick={() => updateSub(s.id, { status: "Actif" })} className="p-1.5 text-slate-400 hover:text-emerald-600 transition-colors" title="Activer">
                        <PlayCircle className="w-5 h-5" />
                      </button>
                    ) : (
                      <button onClick={() => updateSub(s.id, { status: "Suspendu" })} className="p-1.5 text-slate-400 hover:text-red-600 transition-colors" title="Suspendre">
                        <PauseCircle className="w-5 h-5" />
                      </button>
                    )}
                    {s.plan === "Base" ? (
                      <button onClick={() => updateSub(s.id, { plan: "Premium" })} className="p-1.5 text-slate-400 hover:text-yellow-600 transition-colors" title="Passer en Premium">
                        <ArrowUpCircle className="w-5 h-5" />
                      </button>
                    ) : (
                      <button onClick={() => updateSub(s.id, { plan: "Base" })} className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors" title="Passer en Base">
                        <ArrowDownCircle className="w-5 h-5" />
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
