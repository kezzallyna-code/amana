import Image from "next/image";
import Link from "next/link";
import { TrendingUp, Clock, CheckCircle, Star } from "lucide-react";

const microProjects = [
  {
    id: 1,
    title: "Atelier Éclat",
    subtitle: "Maroquinerie d'exception",
    risk: "Faible",
    riskColor: "bg-green-100 text-green-700",
    image: "/real_estate.png",
    capital: "134 002 DA / m",
    duration: "18 mois",
    yield: "11%",
    target: "625 005 DA",
  },
  {
    id: 2,
    title: "Vrac & Co",
    subtitle: "Épicerie fine durable",
    risk: "Modéré",
    riskColor: "bg-yellow-100 text-yellow-700",
    image: "/solar.png",
    capital: "210 000 DA / m",
    duration: "24 mois",
    yield: "9%",
    target: "45 000 DA",
  },
  {
    id: 3,
    title: "BioTrace Solution",
    subtitle: "Traçabilité biologique",
    risk: "Élevé",
    riskColor: "bg-red-100 text-red-700",
    image: "/tech.png",
    capital: "65 000 DA / m",
    duration: "36 mois",
    yield: "15%",
    target: "68 000 DA",
  },
];

const sectorStats = [
  { label: "Taux de Succès", value: "94%", color: "text-green-600" },
  { label: "Rendement moyen annuel de vente dans les enseignes", value: "+12.4%", color: "text-primary" },
  { label: "Garantie Amanaa — Les projets micro-entreprises bénéficient d'une assurance qualité avant leur mise en ligne.", value: "", isText: true },
];

export default function MicroEntreprisePage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="flex gap-6">
        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-primary mb-2">Micro-entreprises à fort potentiel</h1>
            <p className="text-gray-500 text-sm max-w-xl">
              Découvrez des opportunités d'investissement exclusives dans le tissu artisanal et commercial local. Des projets concrets, un impact direct.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {microProjects.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                <div className="relative h-40 overflow-hidden">
                  <Image src={p.image} alt={p.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent"></div>
                  <div className="absolute top-3 right-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${p.riskColor}`}>
                      Risque {p.risk}
                    </span>
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="font-bold text-primary text-sm">{p.title}</h3>
                  <p className="text-xs text-gray-400 mb-3">{p.subtitle}</p>

                  <div className="space-y-2 mb-4 text-[11px] text-gray-600">
                    <div className="flex justify-between">
                      <span>Chiffre d'affaires</span>
                      <span className="font-semibold text-primary">{p.capital}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Montant recherché</span>
                      <span className="font-semibold text-primary">{p.target}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Durée / Rendement</span>
                      <span className="font-semibold text-primary">{p.duration} / {p.yield}</span>
                    </div>
                  </div>

                  <Link
                    href={`/projets/${p.id}/investir`}
                    className="mt-auto w-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold py-2.5 rounded-xl text-center transition-colors"
                  >
                    Investir
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Featured "Coup de Coeur" Project */}
          <div className="bg-white rounded-2xl border-2 border-secondary/30 shadow-md overflow-hidden">
            <div className="bg-secondary/10 px-5 py-2.5 flex items-center gap-2 border-b border-secondary/20">
              <Star className="w-4 h-4 text-secondary fill-secondary" />
              <span className="text-xs font-bold text-secondary uppercase tracking-wider">Coup de Coeur Amanaa</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative h-64">
                <Image src="/real_estate.png" alt="Maison Delcourt" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-primary/30"></div>
              </div>
              <div className="p-6 flex flex-col justify-center">
                <h2 className="text-xl font-bold text-primary mb-1">Maison Delcourt – Haute Boulangerie</h2>
                <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                  Un projet d'expansion pour une institution locale reconnue. Financement destiné à l'ouverture d'un troisième point de vente dans un quartier à fort pouvoir d'achat.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-5">
                  <div>
                    <div className="text-[10px] text-gray-400 uppercase mb-1">Déjà financé</div>
                    <div className="text-lg font-bold text-secondary">9.2%</div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5 mt-1">
                      <div className="bg-secondary h-1.5 rounded-full" style={{ width: "41%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 uppercase mb-1">Financement</div>
                    <div className="text-lg font-bold text-primary">125 000 €</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Link href="/projets/1" className="flex-1 border border-primary text-primary hover:bg-primary hover:text-white text-xs font-semibold py-2.5 rounded-xl text-center transition-colors">
                    Consulter le dossier
                  </Link>
                  <Link href="/projets/1/investir" className="flex-1 bg-primary hover:bg-primary-dark text-white text-xs font-semibold py-2.5 rounded-xl text-center transition-colors">
                    Investir
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-56 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">
            <h3 className="text-xs font-bold text-primary uppercase tracking-wide mb-4">Performance Secteur</h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[11px] text-gray-500">Taux de Succès</span>
                  <span className="text-sm font-extrabold text-green-600">94%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: "94%" }}></div>
                </div>
              </div>

              <div className="bg-background rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <TrendingUp className="w-4 h-4 text-secondary" />
                  <span className="text-xs font-bold text-primary">+12.4%</span>
                </div>
                <div className="text-[10px] text-gray-500">Rendement moyen annuel de vente dans les enseignes</div>
              </div>

              <div className="bg-secondary/5 border border-secondary/20 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <CheckCircle className="w-4 h-4 text-secondary" />
                  <span className="text-xs font-bold text-primary">Garantie Amanaa</span>
                </div>
                <div className="text-[10px] text-gray-500 leading-relaxed">
                  Les projets micro-entreprises bénéficient d'une assurance qualité avant leur mise en ligne.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
