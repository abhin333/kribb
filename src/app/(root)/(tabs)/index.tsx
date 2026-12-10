import { useUser } from "@clerk/expo";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { supabase } from "../../../../lib/supabase";
import { Property } from "../../../../types/indes";

export default function HomeScreen() {
  const { user } = useUser();
  const router = useRouter();
  const [features, setFeatures] = useState<Property[]>();
  const [loading, setLoading] = useState(false);
  const [recommended, setRecommended] = useState<Property[]>();

  const featchProperty = async () => {
    setLoading(true);
    try {
      const { data: featuredData } = await supabase
        .from("properties")
        .select("*")
        .eq("is_featured", true)
        .order("created_at", { ascending: false });

      const { data: recommendedData } = await supabase
        .from("properties")
        .select("*")
        .eq("is_featured", true)
        .order("created_at", { ascending: false });

      setFeatures(featuredData ?? []);
      setRecommended(recommendedData ?? []);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      featchProperty();
    }, []),
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      ) : (
        <Text>HomeScreen</Text>
      )}
    </SafeAreaView>
  );
}
