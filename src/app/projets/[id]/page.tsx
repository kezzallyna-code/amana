import Image from "next/image";
import Link from "next/link";
import { TrendingUp, Clock, Users, ArrowRight, Shield, ChevronRight, Share2, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

const similarProjects = [
  { title: "Notre-Dame Hospital Hub", category: "Immobilier", image: "/real_estate.png" },
  { title: "Azure Sands Resort & Villas", category: "Immobilier", image: "/real_estate.png" },
  { title: "Samsung Logistical Hub", category: "LogiTech", image: "/tech.png" },
];

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center font-sans">
        <h1 className="text-2xl font-bold text-primary">Projet introuvable</h1>
      </div>
    );
  }

  const progress = project.progress;

  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="bg-primary">
        <Navbar />
        <div className="pt-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/projets" className="hover:text-primary transition-colors">Projets</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-primary font-semibold">{project.title}</span>
        </div>

        {/* Title + Actions */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-2">
              <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded">{project.category.toUpperCase()}</span>
              <span className="bg-secondary text-white text-xs font-bold px-3 py-1 rounded">{project.status.toUpperCase()}</span>
            </div>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button className="p-2 border border-gray-200 rounded-lg hover:border-primary transition-colors">
              <Heart className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors" />
            </button>
            <button className="p-2 border border-gray-200 rounded-lg hover:border-primary transition-colors">
              <Share2 className="w-5 h-5 text-gray-400 hover:text-primary transition-colors" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT / MAIN */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Image */}
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
              <Image src={project.image} alt={project.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent"></div>
            </div>

            {/* Project Overview */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-primary mb-4">À propos du projet</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="grid grid-cols-3 gap-4 border-t pt-4">
                <div className="text-center">
                  <div className="text-xs text-gray-400 uppercase mb-1">Réalisation</div>
                  <div className="font-bold text-primary">70 000</div>
                </div>
                <div className="text-center border-x">
                  <div className="text-xs text-gray-400 uppercase mb-1">Surface (m²)</div>
                  <div className="font-bold text-primary">14 000</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-400 uppercase mb-1">Unités</div>
                  <div className="font-bold text-primary">220</div>
                </div>
              </div>
            </div>

            {/* Financial Analysis */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-primary mb-6">Analyse Financière</h2>
              {/* Bar Chart Placeholder */}
              <div className="mb-6">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Rendements Annuels Projetés</p>
                <div className="flex items-end gap-2 h-32">
                  {[40, 55, 70, 85, 95, 100, 90, 80].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-sm"
                        style={{ height: `${h}%`, backgroundColor: i === 5 ? "#d3a84b" : "#033022", opacity: 0.7 + i * 0.04 }}
                      ></div>
                      <span className="text-[9px] text-gray-400">A{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Line chart placeholder */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Évolution de la valeur (DZD)</p>
                <div className="h-20 bg-gray-50 rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 300 60" className="w-full h-full p-2">
                    <polyline
                      fill="none"
                      stroke="#033022"
                      strokeWidth="2"
                      points="0,55 40,45 80,35 120,20 160,25 200,10 240,15 300,5"
                    />
                    <polyline
                      fill="none"
                      stroke="#d3a84b"
                      strokeWidth="2"
                      strokeDasharray="4 2"
                      points="0,58 40,50 80,42 120,30 160,35 200,18 240,22 300,12"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Risk Evaluation */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-primary mb-5">Évaluation des risques</h2>
              <div className="space-y-4">
                {[
                  { label: "Risque de marché Faible", desc: "La localisation premium et la demande soutenue minimisent les risques de dévaluation." },
                  { label: "Risque de construction Moyen", desc: "Un calendrier de livraison strict est en place avec des pénalités contractuelles." },
                ].map((r) => (
                  <div key={r.label} className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-secondary"></div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-primary mb-1">{r.label}</div>
                      <div className="text-xs text-gray-500">{r.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Investment Mechanism */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-primary mb-5">Mécanisme de l'Investissement</h2>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold text-sm">1</div>
                <div>
                  <div className="font-semibold text-primary text-sm mb-1">Finance à tempéraments</div>
                  <div className="text-xs text-gray-500">Le projet est financé par 1 200 investisseurs au cours des 6 prochains mois selon des tranches définies.</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-6">
            {/* Investment Card */}
            <div className="bg-white rounded-2xl border-2 border-secondary shadow-lg p-6 sticky top-24">
              <div className="text-3xl font-extrabold text-primary mb-1">{project.goal}</div>
              <div className="text-xs text-gray-400 mb-4">Objectif de financement</div>

              {/* Progress */}
              <div className="mb-5">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-500">Financé</span>
                  <span className="font-bold text-primary">{progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${progress}%` }}></div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-background rounded-lg p-3">
                  <div className="text-[10px] text-gray-400 uppercase mb-1 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> Rendement</div>
                  <div className="text-sm font-bold text-primary">{project.yield}</div>
                </div>
                <div className="bg-background rounded-lg p-3">
                  <div className="text-[10px] text-gray-400 uppercase mb-1 flex items-center gap-1"><Clock className="w-3 h-3" /> Durée</div>
                  <div className="text-sm font-bold text-primary">{project.duration}</div>
                </div>
                <div className="bg-background rounded-lg p-3">
                  <div className="text-[10px] text-gray-400 uppercase mb-1 flex items-center gap-1"><Users className="w-3 h-3" /> Investisseurs</div>
                  <div className="text-sm font-bold text-primary">842</div>
                </div>
                <div className="bg-background rounded-lg p-3">
                  <div className="text-[10px] text-gray-400 uppercase mb-1">Min. Invest.</div>
                  <div className="text-sm font-bold text-primary">1 000 DA</div>
                </div>
              </div>

              <Link
                href={`/projets/${id}/investir`}
                className="block w-full bg-primary hover:bg-primary-dark text-white text-center font-semibold py-3.5 rounded-xl transition-colors"
              >
                Investir maintenant
              </Link>

              <div className="flex items-center gap-2 mt-4 text-xs text-gray-500 justify-center">
                <Shield className="w-4 h-4 text-secondary" />
                Investissement sécurisé et certifié
              </div>
            </div>
          </div>
        </div>

        {/* Similar Projects */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-primary">Projets similaires</h2>
            <Link href="/projets" className="text-sm text-secondary font-semibold flex items-center gap-1 hover:underline">
              Voir tous <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarProjects.map((p, index) => (
              <Link key={p.title} href={`/projets/${index + 2}`} className="group bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="relative h-40 overflow-hidden">
                  <Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded">{p.category.toUpperCase()}</div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-primary text-sm group-hover:text-secondary transition-colors">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
