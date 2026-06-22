"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  X, Search, ChevronDown, ChevronRight,
  Home, Briefcase, FileText, Settings, Rocket,
  Store, Building2, Factory, Lightbulb
} from "lucide-react";

export interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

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

const topLink = { name: "Tableau de bord", icon: Home, href: "/dashboard" };

const gestionLinks = [
  { name: "Mon portefeuille", icon: Briefcase, href: "/dashboard" },
  { name: "Transactions", icon: FileText, href: "/dashboard/transactions" },
  { name: "Paramètres", icon: Settings, href: "/dashboard/parametres" }
];

export default function InvestmentGalaxySidebar({ isOpen, onClose }: SidebarProps) {
  const [expandedBusinessType, setExpandedBusinessType] = useState<string | null>(null);
  const [expandedDomain, setExpandedDomain] = useState<string | null>(null);

  // Handle Escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const toggleBusinessType = (name: string) => {
    setExpandedBusinessType(expandedBusinessType === name ? null : name);
    setExpandedDomain(null); // Reset domains when changing business type
  };

  const toggleDomain = (name: string) => {
    setExpandedDomain(expandedDomain === name ? null : name);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 z-[70] w-[320px] max-w-[85vw] bg-[#033022]/90 backdrop-blur-xl border-r border-white/10 shadow-2xl flex flex-col text-gray-200 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-2">
                <img src="/logo-white.png" alt="Amanaa" className="h-6 w-auto" />
                <span className="font-bold text-lg text-white">Amanaa Invest</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar">

              {/* Top Link */}
              <div className="p-4 space-y-1">
                <Link
                  href={topLink.href}
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-white/5 hover:text-secondary transition-all group"
                >
                  <topLink.icon className="w-5 h-5 text-gray-400 group-hover:text-secondary transition-colors" />
                  <span className="font-medium text-sm">{topLink.name}</span>
                </Link>
              </div>

              <div className="px-6 py-2">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>

              {/* Business Types Accordion */}
              <div className="p-4 space-y-2">
                {businessTypes.map((type) => {
                  const isExpanded = expandedBusinessType === type.name;
                  return (
                    <div key={type.name} className="flex flex-col">
                      <button
                        onClick={() => toggleBusinessType(type.name)}
                        className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all ${isExpanded
                          ? "bg-secondary/10 text-secondary border border-secondary/20 shadow-[0_0_15px_rgba(var(--secondary-rgb),0.1)]"
                          : "hover:bg-white/5 text-gray-300"
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <type.icon className={`w-5 h-5 ${isExpanded ? "text-secondary" : "text-gray-400"}`} />
                          <span className="font-semibold text-sm">{type.name}</span>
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
                            <div className="pl-4 pr-2 py-2 space-y-1 ml-4 border-l border-white/10 mt-1">
                              {domains.map((domain) => {
                                const isDomainExpanded = expandedDomain === domain.name;
                                return (
                                  <div key={domain.name} className="flex flex-col">
                                    <button
                                      onClick={() => toggleDomain(domain.name)}
                                      className="flex items-center justify-between w-full py-2 px-3 rounded-md hover:bg-white/5 text-left transition-colors group"
                                    >
                                      <span className={`text-sm ${isDomainExpanded ? "text-white font-medium" : "text-gray-400 group-hover:text-gray-200"}`}>
                                        {domain.name}
                                      </span>
                                      <ChevronRight
                                        className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-300 ${isDomainExpanded ? "rotate-90" : ""}`}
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
                                          <div className="pl-4 py-1 space-y-1 ml-2 border-l border-white/5">
                                            {domain.subdomains.map((sub) => (
                                              <Link
                                                key={sub}
                                                href={`/projets?type=${encodeURIComponent(type.name)}&domain=${encodeURIComponent(domain.name)}&sub=${encodeURIComponent(sub)}`}
                                                onClick={onClose}
                                                className="block py-1.5 px-3 text-xs text-gray-500 hover:text-secondary hover:bg-white/5 rounded-md transition-colors"
                                              >
                                                {sub}
                                              </Link>
                                            ))}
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

              <div className="px-6 py-2">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>

              {/* GESTION */}
              <div className="p-4 pt-2 pb-20">
                <h3 className="px-4 text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-3">Gestion</h3>
                <div className="space-y-1">
                  {gestionLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={onClose}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-white/5 hover:text-secondary transition-all group"
                    >
                      <link.icon className="w-5 h-5 text-gray-400 group-hover:text-secondary transition-colors" />
                      <span className="font-medium text-sm">{link.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <style jsx global>{`
              .custom-scrollbar::-webkit-scrollbar {
                width: 4px;
              }
              .custom-scrollbar::-webkit-scrollbar-track {
                background: transparent;
              }
              .custom-scrollbar::-webkit-scrollbar-thumb {
                background: rgba(255, 255, 255, 0.1);
                border-radius: 10px;
              }
              .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                background: rgba(255, 255, 255, 0.2);
              }
            `}</style>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
