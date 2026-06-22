import Image from "next/image";
import Link from "next/link";
import { TrendingUp, Clock, AlertTriangle, ChevronRight, Heart } from "lucide-react";

const startups = [
  {
    id: 1,
    title: "Natuv Tech",
    badge: "AMORCAGE",
    badgeColor: "bg-green-600",
    image: "/tech.png",
    description: "Plateforme d'agriculture urbaine verticale qui révolutionne la production locale de légumes bio...",
    tags: ["Agri-Tech", "B2C"],
    invested: "DZ / LMV PRO(2 / YC5 / MéSD : 200 + 300)",
    capital: "121,43",
    target: "510 350 DZD / 1 500 000",
    investedCount: "42 investors",
    roi: "21.5%",
    duration: "45 mois",
    deadline: "Lucas · Projet piqué www.",
    certification: "Certification MéprSD-DZ CREW: Tendis bps par contenu avec très-alerte d'hommage",
  },
  {
    id: 2,
    title: "SteelBit OS",
    badge: "PRÉ-AMORÇAGE",
    badgeColor: "bg-blue-600",
    image: "/tech.png",
    description: "Système d'exploitation léger et sécurisé pour les PME africaines, optimisé pour les connexions bas-débit...",
    tags: ["SaaS", "Cybersécurité"],
    capital: "Certification MéprSD-DZ CREW: Tendis bps par contenu avec très-alerte d'hommage",
    target: "610 350 DZD / 1 580 000",
    investedCount: "28 investors",
    roi: "19.8%",
    duration: "36 mois",
    deadline: "Offre Limitée",
  },
];

export default function StartUpPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary mb-2">Opportunités Start-up</h1>
        <p className="text-gray-500 text-sm max-w-xl">
          Découvrez des opportunités de jeunes entreprises à fort potentiel de croissance. Des projets innovants, sélectionnés pour leur viabilité et leur impact.
        </p>
        {/* Tabs */}
        <div className="flex gap-2 mt-5">
          {["En vedette", "Récents", "Technologie", "Santé", "Culture"].map((tab, i) => (
            <button
              key={tab}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${i === 0 ? "bg-primary text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-primary hover:text-primary"}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Startups */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {startups.map((s) => (
          <div key={s.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <Image src={s.image} alt={s.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
              <div className="absolute top-3 left-3 flex gap-2">
                <span className={`text-white text-[10px] font-bold px-2.5 py-1 rounded ${s.badgeColor}`}>{s.badge}</span>
              </div>
              <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                <Heart className="w-4 h-4 text-gray-400" />
              </button>
              <div className="absolute bottom-3 left-3">
                <h3 className="text-white font-bold text-lg">{s.title}</h3>
              </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
              {/* Tags */}
              <div className="flex gap-2 mb-3">
                {s.tags.map((tag) => (
                  <span key={tag} className="text-[10px] font-semibold bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-gray-500 text-xs mb-4 line-clamp-2">{s.description}</p>

              {/* Target */}
              <div className="text-xs text-gray-500 mb-1">Objectif: <span className="font-semibold text-primary">{s.target}</span></div>
              <div className="w-full bg-gray-100 rounded-full h-1.5 mb-4">
                <div className="bg-primary h-1.5 rounded-full" style={{ width: "41%" }}></div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                <div className="bg-background rounded-lg p-2 text-center">
                  <div className="text-[9px] text-gray-400 uppercase">Investisseurs</div>
                  <div className="text-xs font-bold text-primary">{s.investedCount}</div>
                </div>
                <div className="bg-background rounded-lg p-2 text-center">
                  <div className="text-[9px] text-gray-400 uppercase flex items-center justify-center gap-0.5"><TrendingUp className="w-2.5 h-2.5" /> ROI</div>
                  <div className="text-xs font-bold text-primary">{s.roi}</div>
                </div>
                <div className="bg-background rounded-lg p-2 text-center">
                  <div className="text-[9px] text-gray-400 uppercase flex items-center justify-center gap-0.5"><Clock className="w-2.5 h-2.5" /> Durée</div>
                  <div className="text-xs font-bold text-primary">{s.duration}</div>
                </div>
              </div>

              <Link
                href={`/projets/${s.id}/investir`}
                className="mt-auto w-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold py-3 rounded-xl text-center transition-colors"
              >
                Investir dans la Startup
              </Link>
            </div>
          </div>
        ))}

        {/* Coming Soon Card */}
        <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-10 min-h-64">
          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-4 text-2xl">+</div>
          <div className="text-sm font-semibold text-gray-500 text-center">Prochains Disponibles</div>
          <div className="text-xs text-gray-400 text-center mt-1">De nouvelles start-up arrivent bientôt.</div>
        </div>
      </div>

      {/* Risk Warning */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex gap-4">
        <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
        <div>
          <div className="font-semibold text-amber-800 text-sm mb-1">Avertissement sur les Risques</div>
          <div className="text-xs text-amber-700 leading-relaxed">
            Investir dans des start-up comporte des risques plus élevés que dans des actifs traditionnels. La performance passée ne garantit pas les résultats futurs. Diversifiez votre portefeuille et n'investissez que ce que vous pouvez vous permettre de perdre.
          </div>
        </div>
      </div>
    </div>
  );
}
