"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle, FileText, DollarSign, Info, Download, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { authService } from "@/services/auth";
import { subscriptionService } from "@/services/subscription";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

type Step = "informations" | "financieres" | "documents" | "validation";

const steps: { id: Step; label: string; icon: React.ElementType }[] = [
  { id: "informations", label: "Informations", icon: Info },
  { id: "financieres", label: "Données Financières", icon: DollarSign },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "validation", label: "Validation", icon: CheckCircle },
];

const businessTypes = [
  "Start-up", "Micro-entreprise", "Moyenne entreprise", "Grande entreprise", "Idée de projet"
];

const domainsList = [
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

const values = [
  {
    label: "IMPACT SOCIAL",
    image: "/solar.png",
    desc: "Chaque projet crée de la valeur pour les communautés locales.",
  },
  {
    label: "TRANSPARENCE",
    image: "/real_estate.png",
    desc: "Un reporting complet et régulier pour chaque investisseur.",
  },
  {
    label: "INNOVATION",
    image: "/tech.png",
    desc: "Soutenir les projets qui façonnent l'économie de demain.",
  },
];

export default function ProposerPage() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState<Step>("informations");
  const [isChecking, setIsChecking] = useState(true);
  const [form, setForm] = useState({
    nom: "",
    businessType: "Start-up",
    domain: "Technologie",
    subdomain: "Intelligence Artificielle",
    description: "",
    localisation: "",
    montantRecherche: "",
    rendementEstime: "",
    duree: "",
  });

  useEffect(() => {
    const checkAccess = async () => {
      const user = await authService.getCurrentUser();
      if (!user) {
        router.push("/connexion");
        return;
      }

      if (user.role === "project_owner" && user.subscription_status !== "active") {
        router.push("/tarifs");
        return;
      }

      setIsChecking(false);
    };
    checkAccess();
  }, [router]);

  if (isChecking) return null;

  const stepIndex = steps.findIndex((s) => s.id === activeStep);

  const handleNext = () => {
    const next = steps[stepIndex + 1];
    if (next) setActiveStep(next.id);
  };

  const handlePrev = () => {
    const prev = steps[stepIndex - 1];
    if (prev) setActiveStep(prev.id);
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="bg-primary">
        <Navbar />
        <div className="pt-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-3">Proposez Votre Projet</h1>
          <p className="text-gray-600 max-w-xl">
            Rejoignez l'écosystème Amanaa Invest. Nous finançons des projets éthiques et durables en Algérie à travers notre communauté d'investisseurs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Steps */}
          <aside className="lg:col-span-1">
            <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sticky top-24">
              <ul className="space-y-1">
                {steps.map((step, i) => {
                  const isDone = i < stepIndex;
                  const isActive = step.id === activeStep;
                  return (
                    <li key={step.id}>
                      <button
                        onClick={() => setActiveStep(step.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive
                            ? "bg-primary text-white shadow"
                            : isDone
                              ? "text-green-600 hover:bg-green-50"
                              : "text-gray-500 hover:bg-gray-50"
                          }`}
                      >
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${isActive ? "bg-white/20" : isDone ? "bg-green-100" : "bg-gray-100"
                          }`}>
                          {isDone ? <CheckCircle className="w-4 h-4 text-green-600" /> : <step.icon className={`w-4 h-4 ${isActive ? "text-white" : "text-gray-400"}`} />}
                        </div>
                        {step.label}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 p-4 bg-background rounded-xl border border-gray-100">
                <p className="text-xs font-semibold text-primary mb-1">Besoin d'aide ?</p>
                <p className="text-[11px] text-gray-500 mb-3">Consultez notre guide de l'entrepreneur pour maximiser vos chances de sélection.</p>
                <button className="flex items-center gap-1.5 text-xs text-secondary font-semibold hover:underline">
                  <Download className="w-3.5 h-3.5" /> Télécharger le guide ↓
                </button>
              </div>
            </nav>
          </aside>

          {/* Form Panel */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
              {/* STEP 1: Informations */}
              {activeStep === "informations" && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-primary">Informations du Projet</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Nom du Projet
                      </label>
                      <input
                        id="nom-projet"
                        type="text"
                        placeholder="ex. Ferme Solaire Aurès"
                        value={form.nom}
                        onChange={(e) => setForm({ ...form, nom: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Type d'entreprise
                      </label>
                      <select
                        value={form.businessType}
                        onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition bg-white"
                      >
                        {businessTypes.map((c) => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Domaine
                      </label>
                      <select
                        value={form.domain}
                        onChange={(e) => {
                          const newDomain = e.target.value;
                          const subds = domainsList.find(d => d.name === newDomain)?.subdomains || [];
                          setForm({ ...form, domain: newDomain, subdomain: subds[0] || "" });
                        }}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition bg-white"
                      >
                        {domainsList.map((c) => <option key={c.name}>{c.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Sous-domaine
                      </label>
                      <select
                        value={form.subdomain}
                        onChange={(e) => setForm({ ...form, subdomain: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition bg-white"
                      >
                        {domainsList.find(d => d.name === form.domain)?.subdomains.map((sub) => (
                          <option key={sub}>{sub}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Description
                    </label>
                    <textarea
                      id="description-projet"
                      rows={5}
                      placeholder="Décrivez votre vision et l'impact social de votre projet..."
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Localisation (Wilaya)
                    </label>
                    <input
                      id="localisation-projet"
                      type="text"
                      placeholder="ex. Batna, Algérie"
                      value={form.localisation}
                      onChange={(e) => setForm({ ...form, localisation: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: Financial */}
              {activeStep === "financieres" && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-primary">Données Financières</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Montant Recherché (DA)
                      </label>
                      <input
                        id="montant"
                        type="number"
                        placeholder="ex. 5 000 000"
                        value={form.montantRecherche}
                        onChange={(e) => setForm({ ...form, montantRecherche: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Rendement Estimé (%)
                      </label>
                      <input
                        id="rendement"
                        type="number"
                        placeholder="ex. 12.5"
                        value={form.rendementEstime}
                        onChange={(e) => setForm({ ...form, rendementEstime: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Durée du Projet (mois)
                      </label>
                      <input
                        id="duree"
                        type="number"
                        placeholder="ex. 36"
                        value={form.duree}
                        onChange={(e) => setForm({ ...form, duree: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Documents */}
              {activeStep === "documents" && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-primary">Documents requis</h2>
                  {[
                    { label: "Business Plan (PDF)", id: "bp-upload" },
                    { label: "Pièce d'identité du porteur", id: "id-upload" },
                    { label: "Extrait de registre de commerce", id: "rc-upload" },
                    { label: "Documents financiers (3 ans)", id: "fin-upload" },
                  ].map((doc) => (
                    <div key={doc.id}>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{doc.label}</label>
                      <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-primary/40 transition-colors cursor-pointer">
                        <FileText className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">Cliquez ou glissez un fichier ici</p>
                        <p className="text-xs text-gray-400 mt-1">PDF, JPG ou PNG · Max 10 MB</p>
                        <input id={doc.id} type="file" className="hidden" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* STEP 4: Validation */}
              {activeStep === "validation" && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-primary">Validation et Soumission</h2>
                  <div className="bg-green-50 border border-green-200 rounded-xl p-5 flex gap-4">
                    <CheckCircle className="w-8 h-8 text-green-500 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-green-800 mb-1">Votre dossier est prêt !</div>
                      <div className="text-sm text-green-700">Toutes les informations requises ont été fournies. Notre équipe examinera votre projet dans un délai de 5 à 10 jours ouvrables.</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {["J'atteste que toutes les informations fournies sont exactes.", "J'accepte les conditions générales d'Amanaa Invest.", "Je consens au traitement de mes données personnelles."].map((item, i) => (
                      <label key={i} className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" className="mt-0.5 w-4 h-4 accent-primary rounded" />
                        <span className="text-sm text-gray-600">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                <button
                  onClick={handlePrev}
                  disabled={stepIndex === 0}
                  className="border border-gray-200 text-gray-600 hover:border-primary hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed font-semibold py-2.5 px-6 rounded-xl transition-colors text-sm"
                >
                  ← Précédent
                </button>
                {activeStep === "validation" ? (
                  <button
                    id="submit-projet"
                    className="bg-secondary hover:bg-secondary-hover text-white font-semibold py-2.5 px-8 rounded-xl transition-colors text-sm flex items-center gap-2"
                  >
                    Enregistrer <CheckCircle className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    id="next-step"
                    onClick={handleNext}
                    className="bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 px-8 rounded-xl transition-colors text-sm flex items-center gap-2"
                  >
                    Enregistrer <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v) => (
            <div key={v.label} className="relative h-44 rounded-2xl overflow-hidden group cursor-pointer shadow-md">
              <div
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                style={{ backgroundImage: `url(${v.image})` }}
              ></div>
              <div className="absolute inset-0 bg-primary/60 group-hover:bg-primary/50 transition-colors"></div>
              <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
                <div className="text-xs font-bold tracking-widest uppercase text-secondary mb-1">{v.label}</div>
                <div className="text-xs text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity">{v.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
