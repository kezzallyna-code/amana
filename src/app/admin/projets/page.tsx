"use client";

import { useState, useEffect } from "react";
import { CheckCircle, XCircle, PauseCircle, Eye, Star } from "lucide-react";

type ProjectStatus = "En attente" | "Approuvé" | "Refusé" | "Suspendu";
type PlanType = "Base" | "Premium";

interface MockProject {
  id: string;
  name: string;
  owner: string;
  businessType: string;
  domain: string;
  subdomain: string;
  plan: PlanType;
  submissionDate: string;
  status: ProjectStatus;
  isFeatured: boolean;
}

const initialProjects: MockProject[] = [
  { id: "p1", name: "Ferme Solaire Aurès", owner: "Karim Z.", businessType: "Start-up", domain: "Énergie", subdomain: "Solaire", plan: "Premium", submissionDate: "2024-05-10", status: "En attente", isFeatured: false },
  { id: "p2", name: "GreenTech Oran", owner: "Sarah M.", businessType: "Moyenne entreprise", domain: "Technologie", subdomain: "Agritech", plan: "Base", submissionDate: "2024-05-12", status: "En attente", isFeatured: false },
  { id: "p3", name: "Smart Delivery", owner: "Amine K.", businessType: "Start-up", domain: "Logistique", subdomain: "Livraison", plan: "Premium", submissionDate: "2024-05-01", status: "Approuvé", isFeatured: true },
];

export default function AdminProjects() {
  const [projects, setProjects] = useState<MockProject[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("admin_mock_projects");
    if (stored) {
      setProjects(JSON.parse(stored));
    } else {
      setProjects(initialProjects);
      localStorage.setItem("admin_mock_projects", JSON.stringify(initialProjects));
    }
  }, []);

  const updateProject = (id: string, updates: Partial<MockProject>) => {
    const updated = projects.map(p => p.id === id ? { ...p, ...updates } : p);
    setProjects(updated);
    localStorage.setItem("admin_mock_projects", JSON.stringify(updated));
  };

  const getStatusBadge = (status: ProjectStatus) => {
    switch(status) {
      case "En attente": return <span className="px-2 py-1 text-xs font-semibold bg-amber-100 text-amber-800 rounded-full">En attente</span>;
      case "Approuvé": return <span className="px-2 py-1 text-xs font-semibold bg-emerald-100 text-emerald-800 rounded-full">Approuvé</span>;
      case "Refusé": return <span className="px-2 py-1 text-xs font-semibold bg-red-100 text-red-800 rounded-full">Refusé</span>;
      case "Suspendu": return <span className="px-2 py-1 text-xs font-semibold bg-slate-100 text-slate-800 rounded-full">Suspendu</span>;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <h2 className="text-lg font-bold text-slate-800">Modération des Projets</h2>
        <p className="text-sm text-slate-500">Validez, refusez ou suspendez les projets soumis par les porteurs.</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">Projet</th>
              <th className="px-6 py-4">Porteur</th>
              <th className="px-6 py-4">Domaine</th>
              <th className="px-6 py-4">Plan</th>
              <th className="px-6 py-4">Date soumission</th>
              <th className="px-6 py-4">Statut</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {projects.map(p => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-800 flex items-center gap-2">
                  {p.name}
                  {p.isFeatured && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
                </td>
                <td className="px-6 py-4 text-slate-600">{p.owner}</td>
                <td className="px-6 py-4 text-slate-600">{p.domain} <span className="text-xs text-slate-400 block">{p.subdomain}</span></td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-md ${p.plan === 'Premium' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' : 'bg-slate-100 text-slate-700'}`}>
                    {p.plan}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600">{p.submissionDate}</td>
                <td className="px-6 py-4">{getStatusBadge(p.status)}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-primary transition-colors" title="Voir détails">
                      <Eye className="w-5 h-5" />
                    </button>
                    {p.status !== "Approuvé" && (
                      <button onClick={() => updateProject(p.id, { status: "Approuvé" })} className="p-1.5 text-slate-400 hover:text-emerald-600 transition-colors" title="Approuver">
                        <CheckCircle className="w-5 h-5" />
                      </button>
                    )}
                    {p.status !== "Refusé" && (
                      <button onClick={() => updateProject(p.id, { status: "Refusé" })} className="p-1.5 text-slate-400 hover:text-red-600 transition-colors" title="Refuser">
                        <XCircle className="w-5 h-5" />
                      </button>
                    )}
                    {p.status === "Approuvé" && (
                      <button onClick={() => updateProject(p.id, { status: "Suspendu" })} className="p-1.5 text-slate-400 hover:text-slate-800 transition-colors" title="Suspendre">
                        <PauseCircle className="w-5 h-5" />
                      </button>
                    )}
                    {p.status === "Approuvé" && p.plan === "Premium" && (
                      <button onClick={() => updateProject(p.id, { isFeatured: !p.isFeatured })} className={`p-1.5 transition-colors ${p.isFeatured ? 'text-yellow-500' : 'text-slate-400 hover:text-yellow-500'}`} title="Mettre en avant">
                        <Star className="w-5 h-5" />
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
