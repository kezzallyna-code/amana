"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Wallet, CheckCircle2, Headset, TrendingUp, ChevronDown, ArrowRight } from "lucide-react";

type Notification = {
  id: number;
  type: "project" | "payment" | "account" | "support" | "performance";
  title: string;
  description: string;
  time: string;
  unread: boolean;
  actionText?: string;
  actionLink?: string;
};

const notifications: Notification[] = [
  {
    id: 1,
    type: "project",
    title: "Nouveau projet disponible : Résidence Les Palmiers",
    description: "Découvrez une nouvelle opportunité d'investissement avec un rendement de 12%.",
    time: "Il y a 2 heures",
    unread: true,
    actionText: "Voir les détails",
    actionLink: "/projets/1"
  },
  {
    id: 2,
    type: "payment",
    title: "Paiement reçu : 4,500 00DA",
    description: "Vos dividendes pour le projet Résidence El Mansour ont été versés sur votre compte.",
    time: "Hier",
    unread: false
  },
  {
    id: 3,
    type: "account",
    title: "Votre compte est validé",
    description: "Félicitations, votre vérification KYC est terminée. Vous pouvez maintenant investir sans limite.",
    time: "Le 12 Oct.",
    unread: true
  },
  {
    id: 4,
    type: "support",
    title: "Nouveau message du support",
    description: "Notre équipe a répondu à votre demande concernant vos documents fiscaux.",
    time: "Le 10 Oct.",
    unread: false
  },
  {
    id: 5,
    type: "performance",
    title: "Mise à jour de performance mensuelle",
    description: "Votre portefeuille a progressé de 2.4% ce mois-ci. Consultez votre rapport détaillé.",
    time: "Le 01 Oct.",
    unread: false
  }
];

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState<"Toutes" | "Non lues" | "Lues">("Toutes");

  const filteredNotifications = notifications.filter((notif) => {
    if (activeTab === "Non lues") return notif.unread;
    if (activeTab === "Lues") return !notif.unread;
    return true;
  });

  const getIconData = (type: string) => {
    switch (type) {
      case "project": return { icon: Building2, bgColor: "bg-green-100", textColor: "text-primary" };
      case "payment": return { icon: Wallet, bgColor: "bg-orange-100", textColor: "text-orange-700" };
      case "account": return { icon: CheckCircle2, bgColor: "bg-blue-100", textColor: "text-blue-700" };
      case "support": return { icon: Headset, bgColor: "bg-gray-200", textColor: "text-gray-600" };
      case "performance": return { icon: TrendingUp, bgColor: "bg-green-100", textColor: "text-primary" };
      default: return { icon: Building2, bgColor: "bg-gray-100", textColor: "text-gray-600" };
    }
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-background font-sans p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-primary mb-6">Notifications</h1>

        {/* Tabs */}
        <div className="flex items-center gap-6 border-b border-gray-200 mb-8">
          {["Toutes", "Non lues", "Lues"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as "Toutes" | "Non lues" | "Lues")}
              className={`pb-3 text-sm font-semibold transition-colors relative ${
                activeTab === tab ? "text-primary" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full"></div>
              )}
            </button>
          ))}
        </div>

        {/* Notification List */}
        <div className="space-y-4 mb-8">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notif) => {
              const { icon: Icon, bgColor, textColor } = getIconData(notif.type);
              
              return (
                <div key={notif.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex gap-5 hover:shadow-md transition-shadow relative">
                  {notif.unread && (
                    <div className="absolute right-6 top-6 w-2.5 h-2.5 rounded-full bg-primary"></div>
                  )}
                  
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${bgColor}`}>
                    <Icon className={`w-6 h-6 ${textColor}`} />
                  </div>

                  <div className="flex-1 pr-8">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-1">
                      <h3 className="font-bold text-primary text-sm">{notif.title}</h3>
                      <span className="text-xs text-gray-400 font-medium whitespace-nowrap sm:ml-4">{notif.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{notif.description}</p>
                    
                    {notif.actionText && notif.actionLink && (
                      <Link href={notif.actionLink} className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-secondary transition-colors">
                        {notif.actionText} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white rounded-xl p-10 text-center border border-gray-100">
              <p className="text-gray-500">Aucune notification dans cette catégorie.</p>
            </div>
          )}
        </div>

        {/* Load More */}
        {filteredNotifications.length > 0 && (
          <div className="flex justify-center">
            <button className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-300 text-sm font-semibold text-primary hover:bg-gray-50 transition-colors">
              Voir plus de notifications
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
