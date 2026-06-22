import { User, Role } from "@/types";

/**
 * Service to handle authentication and user state.
 * Currently uses localStorage but designed to be easily swappable with Supabase.
 */
export const authService = {
  /**
   * Registers a new user and sets their initial state.
   */
  registerUser: async (userData: Partial<User>): Promise<User> => {
    // In a real app with Supabase, this would call supabase.auth.signUp()
    const newUser: User = {
      id: crypto.randomUUID(),
      role: userData.role || "investor",
      subscription_plan: "none",
      subscription_status: "expired", // default, needs to be active via payment
      ...userData,
    };

    // If it's an investor, they don't need a subscription to use the platform.
    if (newUser.role === "investor") {
      newUser.subscription_plan = "base";
      newUser.subscription_status = "active";
    }

    localStorage.setItem("currentUser", JSON.stringify(newUser));
    localStorage.setItem("isAuthenticated", "true");

    return newUser;
  },

  /**
   * Gets the currently authenticated user.
   */
  getCurrentUser: async (): Promise<User | null> => {
    if (typeof window === "undefined") return null;

    const userStr = localStorage.getItem("currentUser");
    if (!userStr) return null;

    return JSON.parse(userStr) as User;
  },

  /**
   * Updates the current user profile.
   */
  updateUser: async (updates: Partial<User>): Promise<User | null> => {
    const user = await authService.getCurrentUser();
    if (!user) return null;

    const updatedUser = { ...user, ...updates };
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    return updatedUser;
  },

  /**
   * Logs out the user.
   */
  logout: async (): Promise<void> => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isAuthenticated");
  }
};
