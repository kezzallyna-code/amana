"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Rocket, Store, Building2, Factory, Lightbulb,
  Briefcase, ArrowLeftRight, Settings, Search, Bell, Plus, ChevronDown, ChevronRight, CreditCard, Calendar
} from "lucide-react";

const domains = [
  { name: "Technologie", subdomains: ["Intelligence Artificielle", "SaaS", "Applications Web & Mobile", "Cybersécurité", "Cloud Computing", "Big Data", "Blockchain", "IoT", "AR/VR"] },
  { name: "Finance & Économie", subdomains: ["Fintech", "Banque", "Assurance", "Investissement", "Comptabilité", "Entrepreneuriat"] },
  { name: "Commerce", subdomains: ["E-commerce", "Marketplace", "Commerce de détail", "Commerce de gros"] },
  { name: "Industrie", subdomains: ["Industrie manufacturière", "Industrie automobile", "Industrie aéronautique", "Ingénierie mécanique", "Sidérurgie", "Industrie chimique", "Industrie textile", "Production d’énergie", "Pétrole & gaz", "Équipements industriels", "Robotique industrielle"] },
  { name: "Immobilier & Construction", subdomains: ["Immobilier", "Promotion immobilière", "Architecture", "Urbanisme", "Construction", "Génie civil", "PropTech"] },
  { name: "Transport & Logistique", subdomains: ["Transport", "Logistique", "Supply Chain", "Aviation", "Maritime", "Mobilité"] },
  { name: "Services aux Entreprises", subdomains: ["Conseil", "Juridique", "LegalTech", "RH", "Recrutement", "Management"] },
  { name: "Santé & Science", subdomains: ["Santé", "MedTech", "Pharmacie", "Biotechnologie", "Laboratoires"] },
  { name: "Agriculture & Environnement", subdomains: ["Agriculture", "Agritech", "Aquaculture", "Développement durable", "ClimateTech"] },
  { name: "Éducation", subdomains: ["Éducation", "Universités", "EdTech", "Formation"] },
  { name: "Médias & Communication", subdomains: ["Journalisme", "Médias digitaux", "Édition", "Création de contenu", "Podcast"] },
  { name: "Industries Créatives", subdomains: ["Mode", "Design", "Musique", "Cinéma", "Jeux vidéo", "Divertissement"] },
  { name: "Alimentation", subdomains: ["FoodTech", "Restaurants", "Agroalimentaire", "Boissons"] },
  { name: "Tourisme & Hôtellerie", subdomains: ["Tourisme", "Voyage", "Hôtellerie"] },
  { name: "Mode de Vie & Bien-être", subdomains: ["Beauté", "Bien-être", "Fitness", "Sport"] },
  { name: "Sécurité & Défense", subdomains: ["Sécurité", "Défense", "Surveillance", "Cybersécurité défensive"] },
  { name: "Science & Recherche", subdomains: ["Recherche scientifique", "Innovation", "DeepTech"] },
  { name: "Impact Social", subdomains: ["ONG", "Économie sociale", "Humanitaire", "Inclusion sociale"] },
  { name: "Autres / Émergents", subdomains: ["Smart City", "Drones", "Industrie spatiale", "Freelance", "Économie des créateurs"] }
];

const businessTypes = [
  { name: "Start-up", icon: Rocket },
  { name: "Micro-entreprise", icon: Store },
  { name: "Moyenne entreprise", icon: Building2 },
  { name: "Grande entreprise", icon: Factory },
  { name: "Idée de projet", icon: Lightbulb }
];

const personalItems = [
  { label: "Mon portefeuille", href: "/dashboard", icon: Briefcase },
  { label: "Transactions", href: "/dashboard/transactions", icon: ArrowLeftRight },
  { label: "Rendez-vous", href: "/dashboard/rendez-vous", icon: Calendar },
  { label: "Abonnement", href: "/abonnement", icon: CreditCard },
  { label: "Paramètres", href: "/dashboard/parametres", icon: Settings },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const [expandedBusinessType, setExpandedBusinessType] = useState<string | null>(null);
  const [expandedDomain, setExpandedDomain] = useState<string | null>(null);

  const toggleBusinessType = (name: string) => {
    setExpandedBusinessType(expandedBusinessType === name ? null : name);
    setExpandedDomain(null);
  };

  const toggleDomain = (name: string) => {
    setExpandedDomain(expandedDomain === name ? null : name);
  };

  const isDashboardHome = pathname === "/dashboard";

  return (
    <aside className="w-[300px] flex-shrink-0 bg-white border-r border-gray-100 min-h-screen flex flex-col">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-gray-100 flex-shrink-0">
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo-green.png" alt="Amanaa Invest Logo" className="h-8 w-auto" />
          <div className="flex flex-col">
            <span className="font-extrabold text-primary text-lg tracking-tight leading-none">Amanaa Invest</span>
            <span className="text-[8px] text-gray-400 mt-0.5 tracking-wider uppercase">Gestion de Patrimoine</span>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto custom-scrollbar">
        {/* Top Link */}
        <div className="p-4 border-b border-gray-100">
          <Link
            href="/dashboard"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all font-medium ${isDashboardHome
                ? "bg-primary/10 text-primary font-bold shadow-sm"
                : "text-gray-600 hover:bg-gray-50 hover:text-primary"
              }`}
          >
            <LayoutDashboard className={`w-5 h-5 ${isDashboardHome ? "text-primary" : "text-gray-400"}`} />
            Tableau de bord
          </Link>
        </div>

        {/* Business Types Accordion */}
        <div className="p-4 space-y-1">
          {businessTypes.map((type) => {
            const isExpanded = expandedBusinessType === type.name;
            return (
              <div key={type.name} className="flex flex-col">
                <button
                  onClick={() => toggleBusinessType(type.name)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all text-sm font-medium ${isExpanded
                      ? "bg-primary/5 text-primary border border-primary/10 shadow-sm"
                      : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <type.icon className={`w-5 h-5 ${isExpanded ? "text-primary" : "text-gray-400"}`} />
                    <span>{type.name}</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Domains */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 pr-2 py-2 space-y-1 ml-6 border-l-2 border-gray-100 mt-1">
                        {domains.map((domain) => {
                          const isDomainExpanded = expandedDomain === domain.name;
                          return (
                            <div key={domain.name} className="flex flex-col">
                              <button
                                onClick={() => toggleDomain(domain.name)}
                                className="flex items-center justify-between w-full py-2 px-3 rounded-md hover:bg-gray-50 text-left transition-colors group"
                              >
                                <span className={`text-[13px] ${isDomainExpanded ? "text-primary font-bold" : "text-gray-500 group-hover:text-primary font-medium"}`}>
                                  {domain.name}
                                </span>
                                <ChevronRight
                                  className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${isDomainExpanded ? "rotate-90 text-primary" : ""}`}
                                />
                              </button>

                              {/* Subdomains */}
                              <AnimatePresence>
                                {isDomainExpanded && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="pl-4 py-1 space-y-1 ml-2 border-l-2 border-gray-100">
                                      {domain.subdomains.map((sub) => {
                                        const subHref = `/projets?type=${encodeURIComponent(type.name)}&domain=${encodeURIComponent(domain.name)}&sub=${encodeURIComponent(sub)}`;
                                        return (
                                          <Link
                                            key={sub}
                                            href={subHref}
                                            className="block py-1.5 px-3 text-[12px] text-gray-500 hover:text-primary hover:bg-gray-50 rounded-md transition-colors font-medium"
                                          >
                                            {sub}
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="border-t border-gray-100"></div>

        {/* Gestion */}
        <div className="p-4 mt-2">
          <p className="px-4 text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-3">Gestion</p>
          <ul className="space-y-1">
            {personalItems.map((item) => {
              const isActive = pathname === item.href && item.href !== "/dashboard";
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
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

      {/* Bottom Profile / Settings */}
      <div className="p-4 border-t border-gray-100 mt-auto bg-gray-50/50">
        <Link href="/dashboard/notifications" className="flex items-center gap-3 px-4 py-3 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-gray-100 hover:shadow-sm group">
          <Bell className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
          <span className="text-sm text-gray-600 font-medium group-hover:text-primary transition-colors">Notifications</span>
        </Link>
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
    </aside>
  );
}
