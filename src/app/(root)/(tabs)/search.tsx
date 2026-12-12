import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import RecommendedCard from "../../../../components/recommended/recommended";
import { supabase } from "../../../../lib/supabase";
import { Property } from "../../../../types";

export default function SearchScreen() {
  const [queryText, setQueryText] = useState("");
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchProperties = useCallback(async (searchValue: string) => {
    setLoading(true);
    try {
      let query = supabase
        .from("properties")
        .select("*")
        .order("created_at", { ascending: false });

      const trimmed = searchValue.trim();
      if (trimmed) {
        query = query.or(
          `title.ilike.%${trimmed}%,city.ilike.%${trimmed}%,address.ilike.%${trimmed}%`,
        );
      }

      const { data, error } = await query;
      if (error) {
        console.error("Failed to fetch properties:", error.message);
      }
      setProperties(data ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProperties(queryText);
    }, 250);

    return () => clearTimeout(timer);
  }, [queryText, fetchProperties]);

  useFocusEffect(
    useCallback(() => {
      fetchProperties(queryText);
    }, [fetchProperties, queryText]),
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="px-5 pb-3 pt-4">
        <Text className="mb-4 text-3xl font-bold text-gray-900">
          Find Property
        </Text>

        <View className="flex-row items-center rounded-full bg-gray-200 px-4 py-2.5">
          <Ionicons name="search-outline" size={18} color="#4B5563" />
          <TextInput
            value={queryText}
            onChangeText={setQueryText}
            placeholder="Search properties, cities..."
            placeholderTextColor="#6B7280"
            className="ml-3 flex-1 text-sm text-gray-900"
            returnKeyType="search"
          />
          {queryText.length > 0 ? (
            <TouchableOpacity onPress={() => setQueryText("")} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color="#6B7280" />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      <View className="flex-1 bg-white">
        {loading ? (
          <ActivityIndicator size="small" color="#2563EB" className="py-8" />
        ) : (
          <FlatList
            data={properties}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View className="px-5 pt-3">
                <RecommendedCard property={item} />
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View className="items-center py-10">
                <Text className="text-sm text-gray-500">
                  No Properties Found
                </Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
