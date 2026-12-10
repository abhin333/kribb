import { useAuth } from "@clerk/expo";
import { useMemo } from "react";
import { createClearSupabaseClient } from "../lib/supabase";

export function useSupabase() {
  const { getToken } = useAuth();

  const client = useMemo(
    () => createClearSupabaseClient(() => getToken()),
    [getToken],
  );
  return client;
}
