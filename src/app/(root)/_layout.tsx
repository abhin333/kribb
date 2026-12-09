import { useAuth } from "@clerk/expo";
import { Redirect, Slot, useSegments } from "expo-router";
import { useUserSync } from "../../../hooks/useUserSync";

export default function RootLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  const segments = useSegments();

  useUserSync();

  if (!isLoaded) {
    return null;
  }

  const inAuthGroup = segments[0] === "(auth)";

  if (!isSignedIn && !inAuthGroup) {
    return <Redirect href="/(auth)/signin" />;
  }

  if (isSignedIn && inAuthGroup) {
    return <Redirect href="/(root)/(tabs)" />;
  }

  return <Slot />;
}
