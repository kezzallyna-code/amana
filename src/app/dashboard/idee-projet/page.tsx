import Image from "next/image";
import { Heart, TrendingUp, ShieldCheck, ArrowRight, Activity, Zap, CheckCircle2, Download } from "lucide-react";

export default function IdeeProjetPage() {
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-primary mb-3">Idées de Projets</h1>
        <p className="text-gray-600 max-w-3xl text-sm lg:text-base leading-relaxed">
          Découvrez des opportunités d'investissement exclusives, sélectionnées avec soin
          pour leur potentiel de croissance durable et leur vision innovante.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 mb-8">
        {/* Main Content Area (Left) */}
        <div className="flex-1 flex flex-col gap-6">
          
          {/* Featured Project Card */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col md:flex-row">
            {/* Image side */}
            <div className="relative h-64 md:h-auto md:w-2/5 flex-shrink-0">
              <Image 
                src="/real_estate.png" 
                alt="Eco-Pulse vertical Farm" 
                fill 
                className="object-cover"
              />
              <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-wider uppercase shadow-md">
                A la une
              </div>
            </div>
            
            {/* Content side */}
            <div className="p-6 md:p-8 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-1">Eco-Pulse vertical Farm</h2>
                  <div className="text-sm font-medium text-secondary">AgriTech & Immobilier Durable</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Investissement</div>
                  <div className="text-xl font-bold text-primary">2.4M €</div>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm my-4 leading-relaxed line-clamp-3">
                Un complexe immobilier hybride intégrant des fermes hydroponiques en circuit fermé 
                au cœur de Paris. Ce projet vise à réduire l'empreinte carbone urbaine tout en générant 
                des revenus stables via la production alimentaire locale et le coworking "vert".
              </p>
              
              <div className="grid grid-cols-2 gap-4 my-4 pb-6 border-b border-gray-100">
                <div>
                  <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">PORTEUR DE PROJET</div>
                  <div className="text-sm font-medium text-primary">Dr. Sarah Mansouri, AgriTech Innov.</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">MARCHÉ CIBLE</div>
                  <div className="text-sm font-medium text-primary">Hôtellerie de luxe & Collectivités</div>
                </div>
              </div>
              
              <div className="mt-auto flex gap-3 pt-2">
                <button className="flex-1 bg-primary hover:bg-[#0a3123] text-white font-medium py-3 rounded-lg transition-colors">
                  Soutenir ce projet
                </button>
                <button className="w-12 h-12 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-400 hover:text-red-500 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Two Secondary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Card 1: Riviera Solar Grid */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold text-primary">Riviera Solar Grid</h3>
                <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-1 rounded-full whitespace-nowrap">
                  ⚡ Énergies Renouv.
                </span>
              </div>
              
              <p className="text-gray-500 text-sm mb-6 line-clamp-2 h-10">
                Modernisation du réseau électrique reliant des unités de stockage par hydrogène vert et parcs solaires flottants haute densité.
              </p>
              
              <div className="mt-auto space-y-4">
                <div className="flex justify-between text-xs border-b border-gray-50 pb-2">
                  <span className="text-gray-400 uppercase tracking-widest font-bold text-[10px]">BUSINESS MODEL</span>
                  <span className="font-bold text-primary">Abonnement Energy-as-a-Service</span>
                </div>
                <div className="flex justify-between text-xs mb-4">
                  <span className="text-gray-400 uppercase tracking-widest font-bold text-[10px]">RISQUES</span>
                  <span className="font-bold text-red-500">Réglementation Maritime</span>
                </div>
                
                <button className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-medium py-2.5 rounded-lg transition-colors">
                  Soutenir ce projet
                </button>
              </div>
            </div>

            {/* Card 2: Luxe-Chain Logistique */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold text-primary">Luxe-Chain Logistique</h3>
                <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-1 rounded-full whitespace-nowrap">
                  📦 Tech & Logistique
                </span>
              </div>
              
              <p className="text-gray-500 text-sm mb-6 line-clamp-2 h-10">
                Solution blockchain pour la traçabilité des actifs de luxe en temps réel, garantissant l'authenticité et sécurisant le marché de la revente.
              </p>
              
              <div className="mt-auto space-y-4">
                <div className="flex justify-between text-xs border-b border-gray-50 pb-2">
                  <span className="text-gray-400 uppercase tracking-widest font-bold text-[10px]">ÉTAT D'AVANCEMENT</span>
                  <span className="font-bold text-primary">Validée (Bêta en cours)</span>
                </div>
                <div className="flex justify-between text-xs mb-4">
                  <span className="text-gray-400 uppercase tracking-widest font-bold text-[10px]">BUDGET</span>
                  <span className="font-bold text-primary">850K €</span>
                </div>
                
                <button className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-medium py-2.5 rounded-lg transition-colors">
                  Soutenir ce projet
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Right Sidebar (Analysis & Trends) */}
        <div className="w-full lg:w-80 flex-shrink-0">
          <div className="bg-primary rounded-2xl p-6 text-white h-full flex flex-col shadow-lg relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            
            <h3 className="font-bold text-lg mb-6 relative z-10">Analyse & Tendances</h3>
            
            <div className="space-y-4 relative z-10 flex-1">
              <div className="bg-white/10 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-secondary mb-2">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-bold text-sm">Marché de l'IA Générative</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Hausse de 34% des investissements directs dans les infrastructures sous-jacentes.
                </p>
              </div>
              
              <div className="bg-white/10 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-secondary mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="font-bold text-sm">ESG & Finance Verte</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Nouveaux cadres réglementaires européens favorisant les projets à impact carbone négatif.
                </p>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] text-secondary font-bold tracking-widest uppercase">Nouvelle Opportunité</span>
                <span className="text-xs text-gray-400">Il y a 2 heures</span>
              </div>
              <h4 className="font-bold text-white mb-2">Wine Crowdtech</h4>
              <p className="text-xs text-gray-300 mb-6 leading-relaxed">
                Découverte de millésimes, en brisant les barrières pour le consommateur haut de gamme. Porteur du projet: Arthur (Ancien Pernod)
              </p>
              <button className="w-full bg-secondary hover:bg-[#c4904b] text-white font-bold py-3 rounded-lg transition-colors text-sm">
                Consulter le dossier complet
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Micro-Investissement Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
          <h2 className="font-bold text-primary">Opportunités de Macro-Investissement</h2>
          <div className="flex gap-4">
            <button className="text-xs font-bold text-gray-400 flex items-center gap-1 hover:text-primary transition-colors">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></svg>
              Filtrer
            </button>
            <button className="text-xs font-bold text-gray-400 flex items-center gap-1 hover:text-primary transition-colors">
              <Download className="w-3.5 h-3.5" />
              Exporter (Excel)
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="text-left font-bold text-gray-400 uppercase py-4 px-6 tracking-wider text-[10px]">PROJET</th>
                <th className="text-left font-bold text-gray-400 uppercase py-4 px-6 tracking-wider text-[10px]">MARCHÉ</th>
                <th className="text-left font-bold text-gray-400 uppercase py-4 px-6 tracking-wider text-[10px]">BUDGET</th>
                <th className="text-left font-bold text-gray-400 uppercase py-4 px-6 tracking-wider text-[10px]">RENTABILITÉ</th>
                <th className="text-right font-bold text-gray-400 uppercase py-4 px-6 tracking-wider text-[10px]">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    </div>
                    <div>
                      <div className="font-bold text-primary">E-Commerce de Luxe</div>
                      <div className="text-[10px] text-gray-400">Marché Africain Émergent</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6 text-gray-600 text-xs">Retail / High-End</td>
                <td className="py-4 px-6 font-bold text-primary">120K DA</td>
                <td className="py-4 px-6">
                  <span className="bg-green-50 text-green-700 text-[10px] font-bold px-2 py-1 rounded">
                    +18.5% Est.
                  </span>
                </td>
                <td className="py-4 px-6 text-right">
                  <button className="text-xs font-bold text-gray-400 hover:text-primary transition-colors">
                    Détails
                  </button>
                </td>
              </tr>
              
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>
                    </div>
                    <div>
                      <div className="font-bold text-primary">Torréfaction Artisanale</div>
                      <div className="text-[10px] text-gray-400">Café de Spécialité</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6 text-gray-600 text-xs">F&B / Gourmet</td>
                <td className="py-4 px-6 font-bold text-primary">45K DA</td>
                <td className="py-4 px-6">
                  <span className="bg-green-50 text-green-700 text-[10px] font-bold px-2 py-1 rounded">
                    +9.2% Est.
                  </span>
                </td>
                <td className="py-4 px-6 text-right">
                  <button className="text-xs font-bold text-gray-400 hover:text-primary transition-colors">
                    Détails
                  </button>
                </td>
              </tr>
              
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <div className="font-bold text-primary">Care-Connect App</div>
                      <div className="text-[10px] text-gray-400">Téléassistance santé</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6 text-gray-600 text-xs">Health Tech / SaaS</td>
                <td className="py-4 px-6 font-bold text-primary">300K DA</td>
                <td className="py-4 px-6">
                  <span className="bg-green-50 text-green-700 text-[10px] font-bold px-2 py-1 rounded">
                    +15.0% Est.
                  </span>
                </td>
                <td className="py-4 px-6 text-right">
                  <button className="text-xs font-bold text-gray-400 hover:text-primary transition-colors">
                    Détails
                  </button>
                </td>
              </tr>

            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-gray-50 text-center">
          <button className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">
            Voir toutes les micro-entreprises
          </button>
        </div>
      </div>
      
    </div>
  );
}
