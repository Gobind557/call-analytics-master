/**
 * Supabase client configuration for frontend.
 * Handles authentication and database operations.
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Missing Supabase environment variables");
  console.error("VITE_SUPABASE_URL:", supabaseUrl ? "Set" : "Missing");
  console.error("VITE_SUPABASE_ANON_KEY:", supabaseAnonKey ? "Set" : "Missing");
  throw new Error(
    "Missing Supabase environment variables. Please check your .env file."
  );
}

// Validate that we're using the anon key (not service_role key)
if (supabaseAnonKey.includes("service_role") || supabaseAnonKey.length < 100) {
  console.error("⚠️ WARNING: You might be using the wrong key!");
  console.error(
    "Frontend should use the ANON/PUBLIC key, not the SERVICE_ROLE key"
  );
  console.error(
    "Get it from: Supabase Dashboard → Project Settings → API → anon public key"
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
