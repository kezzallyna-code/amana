"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Users, FolderOpen, CreditCard, DollarSign, Calendar,
  ShieldCheck, BarChart3, Settings, LogOut, Menu, X
} from "lucide-react";
import { authService } from "@/services/auth";

const navItems = [
  { href: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
];

const managementItems = [
  { href: "/admin/utilisateurs", label: "Utilisateurs", icon: Users },
  { href: "/admin/projets", label: "Projets", icon: FolderOpen },
  { href: "/admin/abonnements", label: "Abonnements", icon: CreditCard },
  { href: "/admin/paiements", label: "Paiements", icon: DollarSign },
  { href: "/admin/rendez-vous", label: "Rendez-vous", icon: Calendar },
  { href: "/admin/moderation", label: "Modération", icon: ShieldCheck },
  { href: "/admin/analyses", label: "Analyses", icon: BarChart3 },
  { href: "/admin/parametres", label: "Paramètres", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    await authService.logout();
    router.push("/connexion");
  };

  const SidebarContent = () => (
    <div className="h-full flex flex-col bg-white w-[300px] border-r border-gray-100">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-gray-100 flex-shrink-0 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo-green.png" alt="Amanaa Invest Logo" className="h-8 w-auto" />
          <div className="flex flex-col">
            <span className="font-extrabold text-primary text-lg tracking-tight leading-none">Amanaa Invest</span>
            <span className="text-[8px] text-gray-400 mt-0.5 tracking-wider uppercase">Gestion de Plateforme</span>
          </div>
        </Link>
        <button className="md:hidden text-gray-400 hover:text-primary" onClick={() => setIsOpen(false)}>
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto custom-scrollbar">
        {/* Top Link */}
        <div className="p-4 border-b border-gray-100">
          {navItems.map(item => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all font-medium ${isActive
                    ? "bg-primary/10 text-primary font-bold shadow-sm"
                    : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                  }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-gray-400"}`} />
                {item.label}
              </Link>
            )
          })}
        </div>

        {/* Gestion de la Plateforme */}
        <div className="p-4 mt-2">
          <p className="px-4 text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-3">Gestion de la Plateforme</p>
          <ul className="space-y-1">
            {managementItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all font-medium ${isActive
                        ? "bg-primary/10 text-primary font-bold shadow-sm"
                        : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                      }`}
                  >
                    <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-primary" : "text-gray-400"}`} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <div className="p-4 border-t border-gray-100 mt-auto bg-gray-50/50">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-gray-100 hover:shadow-sm text-sm font-medium text-red-500 hover:text-red-700"
        >
          <LogOut className="w-5 h-5" />
          Déconnexion
        </button>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );

  return (
    <>
      {/* Mobile Topbar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 z-40 shadow-sm">
        <span className="text-primary font-extrabold text-lg">Amanaa Admin</span>
        <button onClick={() => setIsOpen(true)} className="text-gray-600">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:block flex-shrink-0 z-40 w-[300px]">
        <SidebarContent />
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-[300px] transform transition-transform duration-200 ease-in-out md:hidden ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <SidebarContent />
      </aside>
    </>
  );
}
