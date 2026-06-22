"use client";

import { useState, useEffect } from "react";
import { CheckCircle, XCircle, CalendarClock, Eye } from "lucide-react";

type ApptStatus = "pending" | "confirmed" | "completed" | "cancelled" | "rescheduled";

interface MockAppt {
  id: string;
  investor: string;
  owner: string;
  project: string;
  amount: number;
  date: string;
  time: string;
  type: "Visioconférence" | "Présentiel";
  status: ApptStatus;
}

const initialAppts: MockAppt[] = [
  { id: "A-001", investor: "Reda H.", owner: "Karim Z.", project: "Ferme Solaire Aurès", amount: 1000000, date: "2024-05-20", time: "10:00", type: "Visioconférence", status: "pending" },
  { id: "A-002", investor: "Yasmine B.", owner: "Sarah M.", project: "GreenTech Oran", amount: 500000, date: "2024-05-18", time: "14:30", type: "Présentiel", status: "confirmed" },
];

export default function AdminAppointments() {
  const [appts, setAppts] = useState<MockAppt[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("admin_mock_appts");
    if (stored) {
      setAppts(JSON.parse(stored));
    } else {
      setAppts(initialAppts);
      localStorage.setItem("admin_mock_appts", JSON.stringify(initialAppts));
    }
  }, []);

  const updateAppt = (id: string, updates: Partial<MockAppt>) => {
    const updated = appts.map(a => a.id === id ? { ...a, ...updates } : a);
    setAppts(updated);
    localStorage.setItem("admin_mock_appts", JSON.stringify(updated));
  };

  const getStatusBadge = (status: ApptStatus) => {
    switch(status) {
      case "pending": return <span className="px-2 py-1 text-xs font-semibold bg-amber-100 text-amber-800 rounded-full">En attente</span>;
      case "confirmed": return <span className="px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full">Confirmé</span>;
      case "completed": return <span className="px-2 py-1 text-xs font-semibold bg-emerald-100 text-emerald-800 rounded-full">Terminé</span>;
      case "cancelled": return <span className="px-2 py-1 text-xs font-semibold bg-red-100 text-red-800 rounded-full">Annulé</span>;
      case "rescheduled": return <span className="px-2 py-1 text-xs font-semibold bg-purple-100 text-purple-800 rounded-full">Reprogrammé</span>;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <h2 className="text-lg font-bold text-slate-800">Gestion des Rendez-vous</h2>
        <p className="text-sm text-slate-500">Supervisez les rencontres entre investisseurs et porteurs de projet.</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">Investisseur</th>
              <th className="px-6 py-4">Porteur</th>
              <th className="px-6 py-4">Projet & Montant</th>
              <th className="px-6 py-4">Date & Heure</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Statut</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {appts.map(a => (
              <tr key={a.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-800">{a.investor}</td>
                <td className="px-6 py-4 text-slate-600">{a.owner}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-semibold text-slate-800">{a.project}</span>
                    <span className="text-xs text-secondary">{a.amount.toLocaleString()} DA</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">
                  <div className="flex flex-col">
                    <span>{a.date}</span>
                    <span className="text-xs font-semibold text-slate-500">{a.time}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{a.type}</td>
                <td className="px-6 py-4">{getStatusBadge(a.status)}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-primary transition-colors" title="Voir">
                      <Eye className="w-5 h-5" />
                    </button>
                    {(a.status === "pending" || a.status === "confirmed" || a.status === "rescheduled") && (
                      <>
                        <button onClick={() => updateAppt(a.id, { status: "completed" })} className="p-1.5 text-slate-400 hover:text-emerald-600 transition-colors" title="Marquer comme terminé">
                          <CheckCircle className="w-5 h-5" />
                        </button>
                        <button onClick={() => updateAppt(a.id, { status: "rescheduled" })} className="p-1.5 text-slate-400 hover:text-purple-600 transition-colors" title="Reprogrammer">
                          <CalendarClock className="w-5 h-5" />
                        </button>
                        <button onClick={() => updateAppt(a.id, { status: "cancelled" })} className="p-1.5 text-slate-400 hover:text-red-600 transition-colors" title="Annuler">
                          <XCircle className="w-5 h-5" />
                        </button>
                      </>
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
