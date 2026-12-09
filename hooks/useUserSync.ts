import { useUser } from "@clerk/expo";
import { useEffect } from "react";
import { useUserStore } from "../store/userStore";
import { useSupabase } from "./useSupaBase";

export const useUserSync = () => {
  const { user, isLoaded } = useUser();
  const setIsAdmin = useUserStore((state) => state.setIsAdmin);
  const authSupabase = useSupabase();

  useEffect(() => {
    if (!isLoaded) return;

    if (!user) {
      setIsAdmin(false);
      return;
    }

    let isActive = true;

    const syncUser = async () => {
      const { data, error } = await authSupabase
        .from("users")
        .select("clerk_id, is_admin")
        .eq("clerk_id", user.id)
        .maybeSingle();

      if (!isActive) return;

      if (error) {
        console.error("Failed to fetch user:", error.message);
        return;
      }

      if (data) {
        setIsAdmin(Boolean(data.is_admin));
        return;
      }

      const email = user.emailAddresses[0]?.emailAddress ?? "";
      const { data: newUser, error: insertError } = await authSupabase
        .from("users")
        .insert({
          clerk_id: user.id,
          email,
          first_name: user.firstName ?? "",
          last_name: user.lastName ?? "",
          avatar_url: user.imageUrl ?? "",
        })
        .select("is_admin")
        .single();

      if (!isActive) return;

      if (insertError) {
        console.error("Failed to create user:", insertError.message);
        return;
      }

      setIsAdmin(Boolean(newUser?.is_admin));
    };

    syncUser();

    return () => {
      isActive = false;
    };
  }, [authSupabase, isLoaded, setIsAdmin, user]);
};
