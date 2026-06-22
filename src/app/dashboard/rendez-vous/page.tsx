"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Calendar, Clock, Video, MapPin, CheckCircle, XCircle, RefreshCw, AlertCircle } from "lucide-react";
import { Appointment } from "@/types";

// Mock data
const mockInvestorAppointments: Appointment[] = [
  {
    id: "app-1",
    project_id: "1",
    investor_id: "me",
    owner_id: "owner-1",
    appointment_date: "2026-07-15",
    appointment_time: "10:00",
    investment_amount: 25000,
    meeting_type: "Visioconférence",
    status: "confirmed",
    created_at: new Date().toISOString()
  },
  {
    id: "app-2",
    project_id: "2",
    investor_id: "me",
    owner_id: "owner-2",
    appointment_date: "2026-07-20",
    appointment_time: "14:00",
    investment_amount: 50000,
    meeting_type: "Présentiel",
    status: "pending",
    created_at: new Date().toISOString()
  }
];

const mockOwnerRequests: Appointment[] = [
  {
    id: "req-1",
    project_id: "3",
    investor_id: "inv-1",
    owner_id: "me",
    appointment_date: "2026-07-18",
    appointment_time: "09:00",
    investment_amount: 100000,
    meeting_type: "Visioconférence",
    status: "pending",
    created_at: new Date().toISOString()
  }
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "pending":
      return <span className="px-2.5 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-semibold flex items-center gap-1"><AlertCircle className="w-3 h-3" /> En attente</span>;
    case "confirmed":
      return <span className="px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Confirmé</span>;
    case "cancelled":
    case "refused":
      return <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold flex items-center gap-1"><XCircle className="w-3 h-3" /> Refusé/Annulé</span>;
    case "rescheduled":
      return <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold flex items-center gap-1"><RefreshCw className="w-3 h-3" /> Reprogrammé</span>;
    default:
      return <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold">Terminé</span>;
  }
};

function DashboardRendezVousContent() {
  const searchParams = useSearchParams();
  const showSuccess = searchParams.get("success");
  
  const [activeTab, setActiveTab] = useState<"investor" | "owner">("investor");
  const [successBanner, setSuccessBanner] = useState(showSuccess === "true");

  useEffect(() => {
    if (successBanner) {
      const timer = setTimeout(() => setSuccessBanner(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [successBanner]);

  return (
    <div className="p-6 max-w-7xl mx-auto w-full">
      {successBanner && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <div className="text-sm">
            <span className="font-bold">Votre demande d'investissement a été envoyée.</span> Le porteur de projet doit maintenant confirmer le rendez-vous.
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary mb-1">Rendez-vous</h1>
          <p className="text-gray-500 text-sm">Gérez vos demandes de réunions et vos investissements à venir.</p>
        </div>
        
        {/* Upgrade Banner */}
        <div className="bg-secondary/10 border border-secondary/20 rounded-lg px-4 py-2 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
            <Calendar className="w-4 h-4" />
          </div>
          <div className="text-sm">
            <span className="font-bold text-primary">Plan Base:</span> <span className="text-gray-600">Max 10 rdv/mois</span>
            <div className="text-xs text-secondary font-semibold hover:underline cursor-pointer">Passer Premium (Illimité)</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100">
          <button
            onClick={() => setActiveTab("investor")}
            className={`flex-1 text-sm font-semibold py-4 text-center transition-colors border-b-2 ${
              activeTab === "investor" ? "border-primary text-primary bg-primary/5" : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            Mes rendez-vous (Investisseur)
          </button>
          <button
            onClick={() => setActiveTab("owner")}
            className={`flex-1 text-sm font-semibold py-4 text-center transition-colors border-b-2 ${
              activeTab === "owner" ? "border-primary text-primary bg-primary/5" : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            Demandes reçues (Porteur)
          </button>
        </div>

        <div className="p-0">
          {activeTab === "investor" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50/50 text-gray-500 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-4 font-semibold">Projet</th>
                    <th className="p-4 font-semibold">Investissement</th>
                    <th className="p-4 font-semibold">Date & Heure</th>
                    <th className="p-4 font-semibold">Type</th>
                    <th className="p-4 font-semibold">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {mockInvestorAppointments.map((app) => (
                    <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 font-semibold text-primary">Projet {app.project_id}</td>
                      <td className="p-4 font-bold text-gray-700">{app.investment_amount.toLocaleString()} Da</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-3.5 h-3.5" /> {app.appointment_date}
                        </div>
                        <div className="flex items-center gap-2 text-gray-500 text-xs mt-0.5">
                          <Clock className="w-3 h-3" /> {app.appointment_time}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-gray-600 text-xs">
                          {app.meeting_type === "Visioconférence" ? <Video className="w-3.5 h-3.5 text-secondary" /> : <MapPin className="w-3.5 h-3.5 text-secondary" />}
                          {app.meeting_type}
                        </div>
                      </td>
                      <td className="p-4">{getStatusBadge(app.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "owner" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50/50 text-gray-500 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-4 font-semibold">Investisseur</th>
                    <th className="p-4 font-semibold">Projet</th>
                    <th className="p-4 font-semibold">Montant</th>
                    <th className="p-4 font-semibold">Date demandée</th>
                    <th className="p-4 font-semibold">Type</th>
                    <th className="p-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {mockOwnerRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 font-semibold text-primary">Investisseur {req.investor_id}</td>
                      <td className="p-4 text-gray-600">Projet {req.project_id}</td>
                      <td className="p-4 font-bold text-gray-700">{req.investment_amount.toLocaleString()} Da</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-3.5 h-3.5" /> {req.appointment_date}
                        </div>
                        <div className="flex items-center gap-2 text-gray-500 text-xs mt-0.5">
                          <Clock className="w-3 h-3" /> {req.appointment_time}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-gray-600 text-xs">
                          {req.meeting_type === "Visioconférence" ? <Video className="w-3.5 h-3.5 text-secondary" /> : <MapPin className="w-3.5 h-3.5 text-secondary" />}
                          {req.meeting_type}
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        {req.status === "pending" ? (
                          <div className="flex items-center justify-end gap-2">
                            <button className="px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg text-xs font-semibold transition-colors">Accepter</button>
                            <button className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-semibold transition-colors">Reprogrammer</button>
                            <button className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg text-xs font-semibold transition-colors">Refuser</button>
                          </div>
                        ) : (
                          getStatusBadge(req.status)
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DashboardRendezVous() {
  return (
    <Suspense fallback={<div className="p-6 text-center text-gray-500">Chargement des rendez-vous...</div>}>
      <DashboardRendezVousContent />
    </Suspense>
  );
}
