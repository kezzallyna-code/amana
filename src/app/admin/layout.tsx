import AdminGuard from "@/components/AdminGuard";
import AdminSidebar from "@/components/AdminSidebar";
import { Bell } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-background font-sans">
        <AdminSidebar />
        
        {/* Main Area */}
        <div className="flex-1 flex flex-col min-w-0 pt-16 md:pt-0">
          {/* Top Bar matching DashboardLayout */}
          <header className="hidden md:flex bg-white border-b border-gray-100 px-8 py-3.5 items-center justify-between sticky top-0 z-30 shadow-sm">
            <div className="w-96">
              <div className="relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Rechercher une opportunité..."
                  className="w-full bg-gray-50 border border-gray-100 rounded-full pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link href="/admin/projets" className="bg-primary hover:bg-[#0a3123] text-white font-medium py-2 px-6 rounded-full text-sm transition-colors mr-2">
                + Nouvelle validation
              </Link>
              <Link href="/admin" className="relative p-2 text-gray-500 hover:text-primary transition-colors block">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              </Link>
              <Link href="/admin" className="hover:opacity-80 transition-opacity ml-1">
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-sm font-bold text-white shadow-sm border-2 border-white relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary opacity-50"></div>
                  <span className="relative z-10">A</span>
                </div>
              </Link>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </AdminGuard>
  );
}
