export type Role = "investor" | "project_owner" | "admin";
export type SubscriptionPlan = "none" | "base" | "premium";
export type SubscriptionStatus = "active" | "expired" | "canceled";
export type VisibilityType = "base" | "premium";

export interface User {
  id: string;
  role: Role;
  subscription_plan: SubscriptionPlan;
  subscription_status: SubscriptionStatus;
  // Generic fields
  nom?: string;
  email?: string;
  telephone?: string;
  pays?: string;
  wilaya?: string;
  created_at?: string;
}

export interface Project {
  id: string;
  owner_id: string;
  business_type: string;
  domain: string;
  subdomain: string;
  visibility_type: VisibilityType;
  created_at: string;

  // Generic data fields for mock
  nom: string;
  categorie?: string;
  description?: string;
  localisation?: string;
  montant_recherche?: string;
  rendement_estime?: string;
  duree?: string;
}

export interface Appointment {
  id: string;
  project_id: string;
  investor_id: string;
  owner_id: string;
  appointment_date: string;
  appointment_time: string;
  investment_amount: number;
  meeting_type: 'Visioconférence' | 'Présentiel';
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'rescheduled';
  notes?: string;
  created_at: string;
}
