import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import formatPrice from "../../lib/const";
import { Property } from "../../types";

export default function FeaturedCard({ property }: { property: Property }) {
  const router = useRouter();
  const coverImage = property.images?.[0];
  const isSold = Boolean(property.is_sold);

  return (
    <TouchableOpacity
      onPress={() => router.push(`/(root)/property/${property.id}`)}
      className="w-72 mr-4 rounded-3xl overflow-hidden bg-white"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
      }}
    >
      {/* Image */}
      <View className="relative w-full h-44 bg-gray-100">
        {coverImage ? (
          <Image
            source={{ uri: coverImage }}
            className="w-full h-44"
            style={{ opacity: isSold ? 0.55 : 1 }}
            resizeMode="cover"
          />
        ) : (
          <View className="w-full h-44 items-center justify-center">
            <Ionicons name="image-outline" size={32} color="#9CA3AF" />
          </View>
        )}

        {/* Type Badge */}
        <View className="absolute top-3 left-3 z-10 bg-white/90 px-3 py-1 rounded-full">
          <Text className="text-xs font-semibold text-blue-600 capitalize">
            {property.type}
          </Text>
        </View>

        {/* Sold Badge */}
        {isSold && (
          <View className="absolute top-3 right-3 z-10 bg-red-500 px-3 py-1 rounded-full">
            <Text className="text-xs font-semibold text-white">Sold</Text>
          </View>
        )}
      </View>

      {/* Info */}
      <View className="p-4" style={{ opacity: isSold ? 0.75 : 1 }}>
        <Text
          className="text-base font-bold text-gray-800 mb-1"
          numberOfLines={1}
        >
          {property.title}
        </Text>

        <View className="flex-row items-center gap-1 mb-3">
          <Ionicons name="location-outline" size={13} color="#6B7280" />
          <Text className="text-xs text-gray-500" numberOfLines={1}>
            {property.address}, {property.city}
          </Text>
        </View>

        <View className="flex-row items-center justify-between">
          <Text className="text-blue-600 font-bold text-base">
            {formatPrice(property.price)}
          </Text>
          <View className="flex-row items-center gap-3">
            <View className="flex-row items-center gap-1">
              <Ionicons name="bed-outline" size={13} color="#6B7280" />
              <Text className="text-xs text-gray-500">{property.bedrooms}</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <Ionicons name="water-outline" size={13} color="#6B7280" />
              <Text className="text-xs text-gray-500">
                {property.bathrooms}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
