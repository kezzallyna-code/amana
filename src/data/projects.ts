export type Project = {
  id: number;
  title: string;
  description: string;
  category: "Immobilier" | "Énergie Renouvelable" | "Tech";
  status: "Financé" | "En Vedette" | "Urgent";
  image: string;
  invested: string;
  goal: string;
  yield: string;
  duration: string;
  progress: number;
  risk: "Faible" | "Modéré" | "Élevé";
};

export const projects: Project[] = [
  { id: 1, title: "Azure Heights Residential", description: "Développement de résidences premium situées au cœur du quartier Financier, offrant un cadre de vie exceptionnel avec des finitions de luxe et des installations écologiques.", category: "Immobilier", status: "Financé", image: "/real_estate.png", invested: "1 050 Da / 3 000 Da", goal: "3 000 Da", yield: "12.5%", duration: "5 Ans", progress: 70, risk: "Faible" },
  { id: 2, title: "Parc Éolien Solaris II", description: "Installation solaire à grande échelle régional avec 12 turbines solaires à haute efficacité pour soutenir la transition énergétique.", category: "Énergie Renouvelable", status: "En Vedette", image: "/solar.png", invested: "4 200 Da / 10 000 Da", goal: "10 000 Da", yield: "9.8%", duration: "45 mois", progress: 42, risk: "Modéré" },
  { id: 3, title: "Infrastructure IA FinNet", description: "Financement des centres de données pour la prochaine génération d'applications d'intelligence artificielle et de calcul haute performance.", category: "Tech", status: "Urgent", image: "/tech.png", invested: "250 Da / 500 Da", goal: "500 Da", yield: "16.3%", duration: "8 Ans", progress: 50, risk: "Élevé" },
  { id: 4, title: "Hub Logistique Métro", description: "Centre de distribution dernière génération, plateforme logistique au service de l'ensemble des acteurs du e-commerce de la région.", category: "Immobilier", status: "Financé", image: "/real_estate.png", invested: "750 Da / 500 Da", goal: "500 Da", yield: "4%", duration: "60 Jours", progress: 80, risk: "Faible" },
  { id: 5, title: "Champ Solaire Oasis", description: "Installation solaire à grande échelle pour l'atteinte des objectifs climatiques pour 100 000 foyers dans la région sud.", category: "Énergie Renouvelable", status: "En Vedette", image: "/solar.png", invested: "1 080 Da", goal: "2 000 Da", yield: "16.2%", duration: "45 mois", progress: 54, risk: "Modéré" },
  { id: 6, title: "Processeurs Quantum Core", description: "Leader dans la fabrication de puces pour des technologies applicatives plus rapides et plus efficaces destinées aux machines quantiques.", category: "Tech", status: "En Vedette", image: "/tech.png", invested: "730 000 Da", goal: "1 000 000 Da", yield: "1.4%", duration: "20 Jours", progress: 73, risk: "Élevé" },
];
