import Image from "next/image";
import Link from "next/link";
import { Download, TrendingUp, Users, DollarSign, Shield, ChevronRight, CheckCircle } from "lucide-react";

const milestones = [
  { year: "2023", title: "Digital Pivot", desc: "Automatisation complète du hub logistique de Lyon. Réduction des coûts de 22%." },
  { year: "2021", title: "Expansion Nationale", desc: "Acquisition de trois compétiteurs régionaux et intégration de 120 nouveaux talents." },
  { year: "2016", title: "Fondation", desc: "Lancement de la première plateforme SaaS de gestion de stocks prédictive." },
];

const riskData = [
  { label: "Risque de Marché", value: "FAIBLE", color: "bg-green-100 text-green-700" },
  { label: "Risque Opérationnel", value: "MODÉRÉ", color: "bg-yellow-100 text-yellow-700" },
  { label: "Liquidité", value: "CONTRÔLÉ", color: "bg-blue-100 text-blue-700" },
];

function ProjectionChart() {
  return (
    <svg viewBox="0 0 400 80" className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="projGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#033022" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#033022" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d="M0,70 L80,60 L160,45 L240,30 L320,20 L400,8 L400,80 L0,80 Z" fill="url(#projGrad)" />
      <polyline fill="none" stroke="#033022" strokeWidth="2"
        points="0,70 80,60 160,45 240,30 320,20 400,8" />
      <polyline fill="none" stroke="#d3a84b" strokeWidth="1.5" strokeDasharray="5 3"
        points="0,72 80,65 160,55 240,42 320,35 400,22" />
    </svg>
  );
}

export default function MoyenneEntreprisePage() {
  return (
    <div className="p-6 lg:p-8 pb-24">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <Link href="/dashboard" className="hover:text-primary transition-colors">Opportunités</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-primary font-semibold">Moyenne Entreprise</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MAIN */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex flex-col md:flex-row gap-5">
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-primary mb-3">TechLogistics Solutions S.A.</h1>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  Leader régional dans l'optimisation de la chaîne d'approvisionnement par IA, TechLogistics cherche à étendre ses opérations vers l'Europe du Sud. Une structure solide avec 8 ans d'historique de croissance ininterrompue.
                </p>
                <div className="flex gap-3">
                  <Link href="/projets/1/investir" className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors">
                    Investir Maintenant
                  </Link>
                  <button className="flex items-center gap-2 border border-gray-200 text-gray-600 hover:border-primary hover:text-primary text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors">
                    <Download className="w-4 h-4" /> Télécharger le Prospectus
                  </button>
                </div>
              </div>
              <div className="relative w-full md:w-48 h-40 rounded-xl overflow-hidden flex-shrink-0">
                <Image src="/real_estate.png" alt="TechLogistics" fill className="object-cover" />
                <div className="absolute top-2 left-2 bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded">Bonne Condition AAA</div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: Users, label: "Nombre d'Employés", value: "245", sub: "+20% les 5 ans" },
              { icon: DollarSign, label: "Bénéfice Annuel", value: "1200.4M DA", sub: "" },
              { icon: TrendingUp, label: "Rendement Estimé", value: "14.2%", sub: "Projection sur 5 ans" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                <s.icon className="w-5 h-5 text-secondary mb-2" />
                <div className="text-xl font-extrabold text-primary">{s.value}</div>
                <div className="text-[11px] text-gray-500">{s.label}</div>
                {s.sub && <div className="text-[10px] text-green-600 mt-0.5">↑ {s.sub}</div>}
              </div>
            ))}
          </div>

          {/* Projections Chart */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-bold text-primary text-sm">Prévisions Financières</h2>
                <p className="text-[11px] text-gray-400">Croissance projetée des actifs sous gestion</p>
              </div>
              <div className="flex items-center gap-4 text-[10px] text-gray-500">
                <span className="flex items-center gap-1"><span className="w-6 h-0.5 bg-primary inline-block"></span> Revenus Projetés</span>
              </div>
            </div>
            <div className="h-32">
              <ProjectionChart />
            </div>
            <div className="flex justify-between text-[10px] text-gray-400 mt-2">
              {["2020", "2021", "2022", "2023", "2024", "2025 (Proj)"].map((y) => <span key={y}>{y}</span>)}
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-bold text-primary text-sm mb-5">Historique & Jalons</h2>
            <div className="space-y-5">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-secondary border-2 border-white shadow-sm flex-shrink-0"></div>
                    <div className="w-0.5 bg-gray-200 flex-1 mt-1"></div>
                  </div>
                  <div className="pb-4">
                    <span className="text-[10px] font-bold text-secondary uppercase">{m.year}</span>
                    <div className="font-semibold text-primary text-sm">{m.title}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{m.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-4">
          {/* Funding Need */}
          <div className="bg-white rounded-2xl border-2 border-secondary/30 shadow-sm p-5">
            <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center mb-3">
              <DollarSign className="w-5 h-5 text-secondary" />
            </div>
            <h3 className="font-bold text-primary text-sm mb-1">Besoin de financement</h3>
            <p className="text-xs text-gray-500 mb-4">Capital recherché pour la phase d'expansion européenne.</p>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-gray-500">Objectif : 23M €</span>
              <span className="font-bold text-primary">40% Complété</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2 mb-3">
              <div className="bg-primary h-2 rounded-full" style={{ width: "40%" }}></div>
            </div>
            <div className="text-[10px] text-gray-400">Clôture du tour dans le courant du mois.</div>
          </div>

          {/* Due Diligence */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-green-500" />
              <span className="font-bold text-primary text-sm">Diligence Complétée</span>
            </div>
            <p className="text-xs text-gray-500">Audit financier réalisé par KPMG en Janvier 2024.</p>
          </div>

          {/* Risk Analysis */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-primary text-sm mb-4">Analyse de Risques</h3>
            <div className="space-y-2.5">
              {riskData.map((r) => (
                <div key={r.label} className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">{r.label}</span>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${r.color}`}>{r.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-64 right-0 bg-white border-t border-gray-200 px-8 py-3.5 flex items-center justify-between z-30 shadow-lg">
        <div>
          <div className="font-bold text-primary text-sm">TechLogistics Solutions S.A.</div>
          <div className="text-xs text-gray-400">Investissement minimum : 30 000 €</div>
        </div>
        <Link href="/projets/1/investir" className="bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 px-6 rounded-xl transition-colors text-sm flex items-center gap-2">
          30 000 € → Investir
        </Link>
      </div>
    </div>
  );
}
