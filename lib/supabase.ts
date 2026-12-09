import { createClient } from "@supabase/supabase-js";

const supabaseUrl: any = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey: any = process.env.EXPO_PUBLIC_SUPABASE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY in environment variables.",
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export function createClearSupabaseClient(
  getToken: () => Promise<string | null>,
) {
  return createClient(supabaseUrl, supabaseAnonKey, {
    accessToken: async () => {
      return await getToken();
    },
  });
}
