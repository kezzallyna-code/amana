import { authService } from "./auth";
import { SubscriptionPlan, SubscriptionStatus } from "@/types";

export const subscriptionService = {
  /**
   * Subscribes the current user to a plan.
   */
  subscribeToPlan: async (plan: SubscriptionPlan): Promise<boolean> => {
    // In Supabase, this would call a secure edge function or update the profiles table
    const user = await authService.getCurrentUser();
    if (!user) return false;

    await authService.updateUser({
      subscription_plan: plan,
      subscription_status: "active"
    });
    
    return true;
  },

  /**
   * Checks if the user has an active subscription to access premium features.
   */
  hasActiveSubscription: async (): Promise<boolean> => {
    const user = await authService.getCurrentUser();
    if (!user) return false;
    
    return user.subscription_status === "active";
  },

  /**
   * Gets the user's current plan details.
   */
  getCurrentPlan: async (): Promise<{ plan: SubscriptionPlan, status: SubscriptionStatus } | null> => {
    const user = await authService.getCurrentUser();
    if (!user) return null;
    
    return {
      plan: user.subscription_plan,
      status: user.subscription_status
    };
  }
};
