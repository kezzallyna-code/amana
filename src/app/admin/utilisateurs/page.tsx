"use client";

import { useState, useEffect } from "react";
import { PauseCircle, PlayCircle, Trash2, User } from "lucide-react";

type AccountStatus = "Actif" | "Suspendu";
type UserRole = "investor" | "project_owner";
type SubscriptionPlan = "none" | "base" | "premium";

interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: AccountStatus;
  plan: SubscriptionPlan;
  registrationDate: string;
}

const initialUsers: MockUser[] = [
  { id: "u1", name: "Karim Z.", email: "karim@example.dz", role: "project_owner", status: "Actif", plan: "premium", registrationDate: "2024-05-10" },
  { id: "u2", name: "Sarah M.", email: "sarah@example.dz", role: "investor", status: "Actif", plan: "base", registrationDate: "2024-05-12" },
  { id: "u3", name: "Amine K.", email: "amine@example.dz", role: "project_owner", status: "Suspendu", plan: "base", registrationDate: "2024-05-01" },
];

export default function AdminUsers() {
  const [users, setUsers] = useState<MockUser[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("admin_mock_users");
    if (stored) {
      setUsers(JSON.parse(stored));
    } else {
      setUsers(initialUsers);
      localStorage.setItem("admin_mock_users", JSON.stringify(initialUsers));
    }
  }, []);

  const updateUser = (id: string, updates: Partial<MockUser>) => {
    const updated = users.map(u => u.id === id ? { ...u, ...updates } : u);
    setUsers(updated);
    localStorage.setItem("admin_mock_users", JSON.stringify(updated));
  };

  const deleteUser = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur définitivement ?")) {
      const updated = users.filter(u => u.id !== id);
      setUsers(updated);
      localStorage.setItem("admin_mock_users", JSON.stringify(updated));
    }
  };

  const getRoleLabel = (role: UserRole) => role === "investor" ? "Investisseur" : "Porteur";

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <h2 className="text-lg font-bold text-slate-800">Gestion des Utilisateurs</h2>
        <p className="text-sm text-slate-500">Gérez les comptes investisseurs et porteurs de projets.</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">Utilisateur</th>
              <th className="px-6 py-4">Rôle</th>
              <th className="px-6 py-4">Statut Compte</th>
              <th className="px-6 py-4">Abonnement</th>
              <th className="px-6 py-4">Date d'inscription</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map(u => (
              <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-slate-800">{u.name}</span>
                    <span className="text-xs text-slate-500">{u.email}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{getRoleLabel(u.role)}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${u.status === 'Actif' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                    {u.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-md uppercase tracking-wider ${u.plan === 'premium' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' : u.plan === 'base' ? 'bg-slate-100 text-slate-700' : 'bg-gray-50 text-gray-400'}`}>
                    {u.plan}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600">{u.registrationDate}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-primary transition-colors" title="Voir profil">
                      <User className="w-5 h-5" />
                    </button>
                    {u.status === "Actif" ? (
                      <button onClick={() => updateUser(u.id, { status: "Suspendu" })} className="p-1.5 text-slate-400 hover:text-red-600 transition-colors" title="Suspendre">
                        <PauseCircle className="w-5 h-5" />
                      </button>
                    ) : (
                      <button onClick={() => updateUser(u.id, { status: "Actif" })} className="p-1.5 text-slate-400 hover:text-emerald-600 transition-colors" title="Réactiver">
                        <PlayCircle className="w-5 h-5" />
                      </button>
                    )}
                    <button onClick={() => deleteUser(u.id)} className="p-1.5 text-slate-400 hover:text-red-600 transition-colors" title="Supprimer">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-slate-500">Aucun utilisateur trouvé.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
