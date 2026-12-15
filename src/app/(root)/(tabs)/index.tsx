import { useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FeatureCard from "../../../../components/feartures/featureCard";
import RecommendedCard from "../../../../components/recommended/recommended";
import { supabase } from "../../../../lib/supabase";
import { Property } from "../../../../types/index";

export default function HomeScreen() {
  const { user } = useUser();
  const router = useRouter();
  const [features, setFeatures] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [recommended, setRecommended] = useState<Property[]>([]);

  const fetchProperty = useCallback(async () => {
    setLoading(true);
    try {
      const { data: featuredData, error: featuredError } = await supabase
        .from("properties")
        .select("*")
        .eq("is_featured", true)
        .order("created_at", { ascending: false });

      const { data: recommendedData, error: recommendedError } = await supabase
        .from("properties")
        .select("*")
        .eq("is_featured", false)
        .order("created_at", { ascending: false });

      if (featuredError) {
        console.error(
          "Failed to load featured properties:",
          featuredError.message,
        );
      }
      if (recommendedError) {
        console.error(
          "Failed to load recommended properties:",
          recommendedError.message,
        );
      }

      setFeatures(featuredData ?? []);
      setRecommended(recommendedData ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchProperty();
    }, [fetchProperty]),
  );

  const headerComponent = useMemo(
    () => (
      <View>
        {/* Header */}
        <View className="mt-5 flex-row justify-center ps-5">
          <Image
            source={require("../../../../assets/images/kribb.png")}
            style={{ width: 90, height: 36 }}
            resizeMode="contain"
          />
        </View>

        <View className="mt-5 items-end pr-5">
          <Text className="font-medium">Good Morning 👋🙋‍♂️</Text>
          <Text className="p-3 text-lg font-semibold">{user?.firstName}</Text>
        </View>

        {/* Search Bar */}
        <View className="mx-5 flex-row items-center rounded-full bg-gray-500 px-5 py-4">
          <TouchableOpacity
            onPress={() => router.push("/(root)/(tabs)/search")}
            className="flex-1 flex-row items-center"
          >
            <Ionicons name="search-outline" size={18} color="#9CA3AF" />
            <Text className="flex-1 pl-5 text-sm font-bold text-gray-50">
              Search Properties ,Cities...
            </Text>
          </TouchableOpacity>
        </View>

        {/* Featured Section */}
        <View className="mt-5 mb-3 px-5 flex-row items-center justify-between">
          <Text className="text-xl font-bold text-gray-900">Features</Text>
        </View>

        {loading ? (
          <View className="py-8 items-center justify-center">
            <ActivityIndicator size="small" color="#2563EB" />
          </View>
        ) : (
          <FlatList
            data={features}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => <FeatureCard property={item} />}
            showsHorizontalScrollIndicator={false}
            horizontal
            nestedScrollEnabled
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingBottom: 6,
            }}
            ListEmptyComponent={
              <View className="py-5">
                <Text className="text-sm text-gray-500">
                  No Featured Properties
                </Text>
              </View>
            }
          />
        )}

        {/* Recommended Header */}
        <Text className="px-5 pb-3 pt-6 text-xl font-bold text-gray-900">
          Recommended
        </Text>

        {loading ? (
          <View className="py-6 items-center justify-center">
            <ActivityIndicator size="small" color="#2563EB" />
          </View>
        ) : null}
      </View>
    ),
    [features, loading, router, user?.firstName],
  );

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-white">
      <FlatList
        data={loading ? [] : recommended}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={headerComponent}
        renderItem={({ item }) => (
          <View className="px-5">
            <RecommendedCard property={item} />
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          !loading ? (
            <View className="items-center py-5">
              <Text className="text-sm text-gray-500">No Properties Found</Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}
