import { useAuth, useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface MenuRowProps {
  leftIcon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
}

function MenuRow({ leftIcon, label, onPress }: MenuRowProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className="flex-row items-center justify-between bg-gray-50 px-6 py-4 rounded-2xl"
    >
      <View className="flex-row items-center gap-4">
        <Ionicons name={leftIcon} color="#6B7280" size={22} />
        <Text className="text-base font-medium text-gray-700">{label}</Text>
      </View>
      <Ionicons name="chevron-forward" color="#9CA3AF" size={20} />
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const { signOut } = useAuth();
  const router = useRouter();
  const { user } = useUser();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace("/signin");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const displayName = user?.fullName || user?.firstName || "User";
  const displayEmail = user?.primaryEmailAddress?.emailAddress || "";

  return (
    <SafeAreaView className="flex-1 justify-between bg-white px-5 pb-6">
      <View>
        {/* User Header */}
        <View className="items-center mt-6">
          {user?.imageUrl ? (
            <Image
              source={{ uri: user.imageUrl }}
              className="w-24 h-24 rounded-full mb-4"
            />
          ) : (
            <View className="w-24 h-24 rounded-full bg-gray-100 items-center justify-center mb-4">
              <Ionicons name="person-outline" size={40} color="#6B7280" />
            </View>
          )}
          <Text className="text-xl font-bold text-gray-900">{displayName}</Text>
          {displayEmail ? (
            <Text className="text-gray-500 mt-1">{displayEmail}</Text>
          ) : null}
        </View>

        {/* Menu Rows */}
        <View className="mt-10 gap-3">
          <MenuRow
            leftIcon="heart-outline"
            label="Saved Properties"
            onPress={() => router.push("/(root)/(tabs)/saved")}
          />
          <MenuRow leftIcon="notifications-outline" label="Notifications" />
          <MenuRow leftIcon="settings-outline" label="Settings" />
          <MenuRow leftIcon="help-circle-outline" label="Help & Support" />
        </View>
      </View>

      {/* Logout Button */}
      <View className="items-center pt-4">
        <TouchableOpacity
          onPress={handleSignOut}
          activeOpacity={0.8}
          className="bg-pink-100 px-8 h-11 rounded-full items-center justify-center"
        >
          <Text className="text-gray-700 font-semibold">Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
