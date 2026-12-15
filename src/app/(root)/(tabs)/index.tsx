import { useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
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

  const fetchProperty = async () => {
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
  };

  useFocusEffect(
    useCallback(() => {
      fetchProperty();
    }, []),
  );

  const renderHeader = () => (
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
      <View className="mx-5 flex-row items-center  rounded-full bg-gray-500 px-5 py-4">
        <TouchableOpacity
          onPress={() => router.push("/(root)/(tabs)/search")}
          className="flex-1 flex-row items-center"
        >
          <Ionicons name="search-outline" size={18} color="#9CA3AF" />
          <Text className="flex-1 pl-5 text-sm font-bold text-gray-50">
            Search Properties ,Cities...
          </Text>
        </TouchableOpacity>

        {/* <TouchableOpacity
          onPress={() => router.push("/(root)/(tabs)/search?openFilters=true")}
          hitSlop={8}
        >
          <Ionicons name="options-outline" size={16} color="white" />
        </TouchableOpacity> */}
      </View>

      {/* Featured Section */}
      <View className="mb-2 mt-4 pb-3 pl-5 ">
        <Text className="text-xl font-bold">Features</Text>
      </View>
      {loading ? (
        <ActivityIndicator size="small" color="#2563EB" className="py-10" />
      ) : (
        <FlatList
          data={features}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <FeatureCard property={item} />}
          showsHorizontalScrollIndicator={false}
          horizontal
          style={{ paddingBottom: 3 }}
          contentContainerStyle={{ paddingHorizontal: 20 }}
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
      <Text className="px-5 pb-3 pt-6  text-xl font-bold">Recommended</Text>

      {loading ? (
        <ActivityIndicator size="small" color="#2563EB" className="py-6" />
      ) : null}
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList
        data={loading ? [] : recommended}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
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
