import { supabase } from "./supabaseClient";

export const BRANDS = {
  Admin: "Admin",
};

export async function getUserBrand() {
  try {
    const { data, error } = await supabase.auth.getUser();

    if (error) {
      console.error("Error getting user:", error.message);
      return "Unknown";
    }

    const user = data.user;

    if (!user || !user.email) {
      console.warn("No user logged in");
      return "Unknown";
    }

    return BRANDS.Admin || "Unknown";
  } catch (err) {
    console.error("Unexpected error in getUserBrand:", err);
    return "Unknown";
  }
}
