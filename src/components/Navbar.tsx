"use client";

import { Search, Bell, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import InvestmentGalaxySidebar from "./InvestmentGalaxySidebar";

export default function Navbar() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    const isDashboardOrProfile = pathname?.startsWith("/dashboard") || pathname?.startsWith("/profil") || pathname?.startsWith("/notifications");

    if (authStatus === 'true' || isDashboardOrProfile) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <>
      <nav className={`fixed top-0 inset-x-0 z-50 px-6 md:px-12 lg:px-24 flex items-center justify-between text-white transition-all duration-500 ${isScrolled
        ? "py-3 bg-[#033022]/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] border-b border-white/10"
        : "py-5 bg-transparent border-b border-white/5"
        }`}>
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            className="group relative flex items-center justify-center p-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_20px_rgba(255,255,255,0.1)] transition-all duration-300 hover:-translate-y-0.5"
            aria-label="Ouvrir le menu"
          >
            <Menu className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
          </button>

          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity text-left">
            <img src="/logo-white.png" alt="Amanaa Invest Logo" className="h-8 w-auto" />
            <span className="font-bold text-xl tracking-tight hidden sm:block">Amanaa Invest</span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="relative text-white hover:text-secondary transition-colors group">
            Accueil
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <div className="relative group">
            <Link href="/projets" className="relative text-white hover:text-secondary transition-colors py-2 inline-block">
              Projets
              <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
            </Link>

            <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left -translate-y-2 group-hover:translate-y-0 text-gray-800 flex flex-col py-2 z-50">
              <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                ⭐ Projets Premium
              </div>
              <Link href="/projets" className="px-4 py-2 text-sm hover:bg-gray-50 hover:text-secondary transition-colors">
                Featured Project 1
              </Link>
              <Link href="/projets" className="px-4 py-2 text-sm hover:bg-gray-50 hover:text-secondary transition-colors">
                Featured Project 2
              </Link>
              <Link href="/projets" className="px-4 py-2 text-sm hover:bg-gray-50 hover:text-secondary transition-colors mb-2">
                Featured Project 3
              </Link>

              <div className="h-px bg-gray-100 my-1 w-full"></div>

              <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mt-1 mb-1">
                📂 Tous les Projets
              </div>
              <Link href="/projets" className="px-4 py-2 text-sm font-medium hover:bg-gray-50 hover:text-secondary transition-colors">
                Explorer tout (Base + Premium)
              </Link>
            </div>
          </div>
          <Link href="/communaute" className="relative text-white hover:text-secondary transition-colors group">
            Communauté
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher des opportunités..."
              className="bg-white/10 border border-white/20 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary w-64"
            />
          </div>

          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <Link href="/dashboard/notifications" className="relative p-2 text-white hover:text-secondary transition-colors block">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-2 w-2 h-2 bg-red-500 rounded-full border border-primary"></span>
              </Link>
              <Link href="/profil" className="hover:opacity-80 transition-opacity ml-1">
                <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-sm font-bold text-white shadow-sm border-2 border-white relative overflow-hidden">
                  <span className="relative z-10">M</span>
                </div>
              </Link>
            </div>
          ) : (
            <>
              <Link href="/connexion" className="text-sm font-medium hover:text-secondary transition-colors">Connexion</Link>
              <Link href="/inscription" className="bg-secondary hover:bg-secondary-hover text-white text-sm font-semibold py-2 px-5 rounded-md transition-colors">
                S'inscrire
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Investment Galaxy Sidebar */}
      <InvestmentGalaxySidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
    </>
  );
}
