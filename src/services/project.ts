import { Project, VisibilityType } from "@/types";
import { authService } from "./auth";

export const projectService = {
  /**
   * Creates a new project. Enforces payment protection.
   */
  createProject: async (projectData: Partial<Project>): Promise<Project | { error: string }> => {
    const user = await authService.getCurrentUser();
    if (!user) return { error: "Non authentifié" };
    
    if (user.role === "project_owner" && user.subscription_status !== "active") {
      return { error: "Abonnement inactif ou expiré. Veuillez renouveler." };
    }

    const newProject: Project = {
      id: crypto.randomUUID(),
      owner_id: user.id,
      business_type: projectData.business_type || "",
      domain: projectData.domain || "",
      subdomain: projectData.subdomain || "",
      visibility_type: user.subscription_plan === "premium" ? "premium" : "base",
      created_at: new Date().toISOString(),
      nom: projectData.nom || "",
      ...projectData,
    };

    // Store in localStorage as a mock array
    const projects = await projectService.getAllProjects();
    projects.push(newProject);
    localStorage.setItem("projects", JSON.stringify(projects));
    
    return newProject;
  },

  /**
   * Gets all projects from the database.
   */
  getAllProjects: async (): Promise<Project[]> => {
    if (typeof window === "undefined") return [];
    const projStr = localStorage.getItem("projects");
    if (!projStr) return [];
    return JSON.parse(projStr) as Project[];
  },

  /**
   * Filters projects for the Header and Homepage logic.
   */
  getProjectsByVisibility: async (): Promise<{ premium: Project[], base: Project[] }> => {
    const projects = await projectService.getAllProjects();
    
    // Sort logic: Premium > Standard is achieved by splitting them
    const premium = projects.filter(p => p.visibility_type === "premium");
    const base = projects.filter(p => p.visibility_type === "base");
    
    return { premium, base };
  }
};
