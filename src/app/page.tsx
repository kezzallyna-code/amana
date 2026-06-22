import Image from "next/image"; // still used for project cards
import Link from "next/link";
import { Building, Zap, Cpu, Factory } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 lg:px-24">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero_bg.png"
            alt="Family discussing investments"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/70 md:bg-primary/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
            Investissez dans l'Avenir de la Croissance Souveraine
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl text-balance">
            La plateforme de co-investissement de premier plan, alliant excellence et éthique. Rejoignez des investisseurs pionniers dans des projets à fort impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/projets" className="bg-secondary hover:bg-secondary-hover text-white font-semibold py-3 px-8 rounded-md transition-colors text-center">
              Explorer les Opportunités
            </Link>
            <Link href="/dashboard" className="bg-transparent border border-white hover:bg-white/10 text-white font-semibold py-3 px-8 rounded-md transition-colors text-center">
              En savoir plus
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-white py-12 px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
          <div className="pt-4 md:pt-0">
            <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">248.5M</div>
            <div className="text-sm uppercase tracking-wider text-gray-300">Total Investi</div>
          </div>
          <div className="pt-4 md:pt-0">
            <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">1 420+</div>
            <div className="text-sm uppercase tracking-wider text-gray-300">Projets Réussis</div>
          </div>
          <div className="pt-4 md:pt-0">
            <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">85.2K</div>
            <div className="text-sm uppercase tracking-wider text-gray-300">Investisseurs Actifs</div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="text-secondary text-sm font-bold tracking-wider uppercase mb-2">Sélection Premium</p>
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Projets d'Investissement Mis en Avant</h2>
            </div>
            <Link href="/projets" className="hidden md:block text-primary font-medium hover:text-secondary transition-colors border-b border-primary hover:border-secondary pb-1">
              Voir tous les projets
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 flex flex-col group">
              <div className="relative h-56 overflow-hidden">
                <Image src="/real_estate.png" alt="The Meridian Heights" fill loading="eager" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-sm">
                  Immobilier
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-primary mb-2">The Meridian Heights</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2">Résidence de luxe au coeur de la ville avec des installations écologiques de classe mondiale.</p>
                
                <div className="mt-auto">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600 font-medium">Objectif: 5 000 000 DA</span>
                    <span className="text-primary font-bold">65%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "65%" }}></div>
                  </div>
                  <div className="flex gap-4 mb-6">
                    <div className="bg-background rounded px-3 py-2 flex-1">
                      <div className="text-xs text-gray-500 uppercase">Rendement Est.</div>
                      <div className="font-bold text-primary">12.4%</div>
                    </div>
                    <div className="bg-background rounded px-3 py-2 flex-1">
                      <div className="text-xs text-gray-500 uppercase">Durée de Détention</div>
                      <div className="font-bold text-primary">5 Ans</div>
                    </div>
                  </div>
                  <button className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-3 rounded transition-colors">
                    Investir maintenant
                  </button>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 flex flex-col group">
              <div className="relative h-56 overflow-hidden">
                <Image src="/solar.png" alt="Solar-Grid Horizon" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-sm">
                  Énergie Renouvelable
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-primary mb-2">Solar-Grid Horizon</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2">Projet d'expansion d'énergie solaire dans le sud, avec une capacité de plus de 50 MW.</p>
                
                <div className="mt-auto">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600 font-medium">Objectif: 12 500 000 DA</span>
                    <span className="text-primary font-bold">48%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "48%" }}></div>
                  </div>
                  <div className="flex gap-4 mb-6">
                    <div className="bg-background rounded px-3 py-2 flex-1">
                      <div className="text-xs text-gray-500 uppercase">Rendement Est.</div>
                      <div className="font-bold text-primary">9.8%</div>
                    </div>
                    <div className="bg-background rounded px-3 py-2 flex-1">
                      <div className="text-xs text-gray-500 uppercase">Durée de Détention</div>
                      <div className="font-bold text-primary">8 Ans</div>
                    </div>
                  </div>
                  <button className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-3 rounded transition-colors">
                    Investir maintenant
                  </button>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 flex flex-col group">
              <div className="relative h-56 overflow-hidden">
                <Image src="/tech.png" alt="Alpha-Core Quantum" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-sm">
                  Technologie
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-primary mb-2">Alpha-Core Quantum</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2">Financement de R&D pour une infrastructure de centre de données quantique de nouvelle génération.</p>
                
                <div className="mt-auto">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600 font-medium">Objectif: 25 000 000 DA</span>
                    <span className="text-primary font-bold">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                  </div>
                  <div className="flex gap-4 mb-6">
                    <div className="bg-background rounded px-3 py-2 flex-1">
                      <div className="text-xs text-gray-500 uppercase">Rendement Est.</div>
                      <div className="font-bold text-primary">22.0%</div>
                    </div>
                    <div className="bg-background rounded px-3 py-2 flex-1">
                      <div className="text-xs text-gray-500 uppercase">Durée de Détention</div>
                      <div className="font-bold text-primary">10 Ans</div>
                    </div>
                  </div>
                  <button className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-3 rounded transition-colors">
                    Investir maintenant
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Asset Classes Section */}
      <section className="py-20 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Classes d'Actifs Diversifiées</h2>
          <p className="text-gray-600">
            Adossez votre portefeuille avec des opportunités éthiquement vérifiées dans plusieurs secteurs de développement économique mondial.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-8 flex flex-col items-center justify-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group">
            <Building className="w-10 h-10 text-secondary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold text-primary">Immobilier</h3>
          </div>
          <div className="bg-white rounded-xl p-8 flex flex-col items-center justify-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group">
            <Zap className="w-10 h-10 text-secondary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold text-primary text-center">Énergie<br/>Renouvelable</h3>
          </div>
          <div className="bg-white rounded-xl p-8 flex flex-col items-center justify-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group">
            <Cpu className="w-10 h-10 text-secondary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold text-primary">Actions Tech</h3>
          </div>
          <div className="bg-white rounded-xl p-8 flex flex-col items-center justify-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group">
            <Factory className="w-10 h-10 text-secondary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold text-primary">Industrie</h3>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-5xl mx-auto bg-primary rounded-3xl p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Prêt à Façonner L'Avenir ?</h2>
            <p className="text-gray-300 mb-10 max-w-2xl mx-auto text-lg">
              Rejoignez une communauté innovante d'investisseurs visionnaires bâtissant un héritage de croissance souveraine et de stabilité financière.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/inscription" className="bg-secondary hover:bg-secondary-hover text-white font-semibold py-3 px-8 rounded-md transition-colors text-center">
                Commencer aujourd'hui
              </Link>
              <Link href="/dashboard" className="bg-transparent border border-white hover:bg-white/10 text-white font-semibold py-3 px-8 rounded-md transition-colors text-center">
                Prendre rendez-vous
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
