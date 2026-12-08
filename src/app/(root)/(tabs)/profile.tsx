import { useAuth } from "@clerk/expo";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function profile() {
  const { signOut } = useAuth();
  const router = useRouter();
  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace("/signin");
    } catch (error) {
      console.error("Error signin", error);
    }
  };
  return (
    <SafeAreaView>
      <Text>profile</Text>
      <TouchableOpacity>
        <Text onPress={handleSignOut}>Logout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
