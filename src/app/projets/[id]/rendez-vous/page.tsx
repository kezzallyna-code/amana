"use client";

import { useState, useEffect } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar as CalendarIcon, Clock, Video, MapPin, CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

// Mock data for owner
const projectOwner = "Amine Benali (Porteur de projet)";

export default function RendezVousPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = params.id as string;
  const amountParam = searchParams.get("amount");
  const amount = amountParam ? parseInt(amountParam) : 25000;

  const project = projects.find((p) => p.id === parseInt(id));

  const [meetingType, setMeetingType] = useState<"Visioconférence" | "Présentiel">("Visioconférence");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Calendar generation
  const today = new Date();

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth.getFullYear(), currentMonth.getMonth());
  const firstDay = getFirstDayOfMonth(currentMonth.getFullYear(), currentMonth.getMonth());
  // Adjust so Monday is 0
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const availableHours = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"];

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) return;

    // In a real app, send API request here
    router.push(`/dashboard/rendez-vous?success=true`);
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-primary">Projet introuvable</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans flex flex-col">
      <div className="bg-primary">
        <Navbar />
        <div className="pt-20"></div>
      </div>

      <div className="flex-1 max-w-7xl mx-auto px-6 md:px-12 py-10 w-full">
        <Link href={`/projets/${id}/investir`} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Retour à l'investissement
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">Planifier un rendez-vous</h1>
          <p className="text-gray-500 text-sm">
            Discutez de votre investissement de <span className="font-bold text-primary">{amount.toLocaleString()} Da</span> avec le porteur de projet.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT: Project & Options */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="relative h-32 w-full">
                <Image src={project.image} alt={project.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-primary/20"></div>
              </div>
              <div className="p-5">
                <div className="text-xs font-bold text-secondary uppercase tracking-widest mb-1">{project.category}</div>
                <h2 className="font-bold text-lg text-primary mb-3">{project.title}</h2>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4 pb-4 border-b border-gray-100">
                  <div className="w-8 h-8 rounded-full bg-secondary/20 flex flex-shrink-0 items-center justify-center text-secondary font-bold">
                    {projectOwner.charAt(0)}
                  </div>
                  <span>{projectOwner}</span>
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase mb-1">Montant sélectionné</div>
                  <div className="text-2xl font-bold text-primary">{amount.toLocaleString()} Da</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-primary mb-4">Type de rendez-vous</h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setMeetingType("Visioconférence")}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${meetingType === "Visioconférence"
                      ? "border-secondary bg-secondary/5 text-primary"
                      : "border-gray-100 text-gray-500 hover:border-gray-200"
                    }`}
                >
                  <Video className={`w-6 h-6 mb-2 ${meetingType === "Visioconférence" ? "text-secondary" : "text-gray-400"}`} />
                  <span className="text-sm font-semibold">Visioconférence</span>
                </button>
                <button
                  onClick={() => setMeetingType("Présentiel")}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${meetingType === "Présentiel"
                      ? "border-secondary bg-secondary/5 text-primary"
                      : "border-gray-100 text-gray-500 hover:border-gray-200"
                    }`}
                >
                  <MapPin className={`w-6 h-6 mb-2 ${meetingType === "Présentiel" ? "text-secondary" : "text-gray-400"}`} />
                  <span className="text-sm font-semibold">Présentiel</span>
                </button>
              </div>
            </div>
          </div>

          {/* MIDDLE: Calendar */}
          <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-primary mb-4 flex items-center justify-between">
              Sélectionnez une date
              <div className="flex gap-2">
                <button onClick={prevMonth} className="p-1 rounded hover:bg-gray-100 text-gray-500">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={nextMonth} className="p-1 rounded hover:bg-gray-100 text-gray-500">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </h3>

            <div className="text-center font-semibold text-gray-700 mb-4">
              {currentMonth.toLocaleDateString("fr-FR", { month: "long", year: "numeric" }).toUpperCase()}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((day) => (
                <div key={day} className="text-xs font-bold text-gray-400">{day}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {Array.from({ length: startOffset }).map((_, i) => (
                <div key={`empty-${i}`} className="p-2"></div>
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
                const isSunday = date.getDay() === 0;
                const isPast = date < new Date(today.setHours(0, 0, 0, 0));
                const disabled = isSunday || isPast;
                const isSelected = selectedDate?.getDate() === day && selectedDate?.getMonth() === currentMonth.getMonth();

                return (
                  <button
                    key={day}
                    disabled={disabled}
                    onClick={() => {
                      setSelectedDate(date);
                      setSelectedTime(null);
                    }}
                    className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center text-sm font-semibold transition-all ${isSelected
                        ? "bg-primary text-white shadow-md"
                        : disabled
                          ? "text-gray-300 cursor-not-allowed"
                          : "text-gray-700 hover:bg-secondary/20 hover:text-primary"
                      }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Time Slots & Summary */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 min-h-[300px]">
              <h3 className="font-bold text-primary mb-4">
                {selectedDate ? `Heures pour le ${selectedDate.toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}` : "Sélectionnez une date d'abord"}
              </h3>

              {!selectedDate ? (
                <div className="flex flex-col items-center justify-center h-48 text-gray-400">
                  <CalendarIcon className="w-10 h-10 mb-2 opacity-20" />
                  <p className="text-sm">En attente de la date</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {availableHours.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-3 rounded-xl border text-sm font-semibold transition-all ${selectedTime === time
                          ? "border-primary bg-primary text-white shadow-md"
                          : "border-gray-200 text-primary hover:border-primary"
                        }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {selectedDate && selectedTime && (
              <div className="bg-primary rounded-2xl p-6 text-white shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="font-bold mb-4 text-secondary">Résumé de la demande</h3>
                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex items-center gap-3">
                    <CalendarIcon className="w-5 h-5 text-secondary" />
                    <span>{selectedDate.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-secondary" />
                    <span>{selectedTime}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {meetingType === "Visioconférence" ? <Video className="w-5 h-5 text-secondary" /> : <MapPin className="w-5 h-5 text-secondary" />}
                    <span>{meetingType}</span>
                  </div>
                </div>
                <button
                  onClick={handleConfirm}
                  className="w-full bg-secondary hover:bg-[#b0883a] text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg"
                >
                  Confirmer ma demande
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
