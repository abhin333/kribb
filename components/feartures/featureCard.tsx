import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import formatPrice from "../../lib/const";
import { Property } from "../../types";

export default function FeatureCard({ property }: { property: Property }) {
  const router = useRouter();
  const imageUri = property.images?.[0];

  return (
    <TouchableOpacity
      className="mr-2 w-72 overflow-hidden rounded-2xl bg-white"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
        opacity: property.is_sold ? 0.65 : 1,
      }}
      onPress={() => router.push(`/(root)/property/${property.id}`)}
    >
      <View className="relative">
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            className="h-44 w-72"
            resizeMode="cover"
          />
        ) : (
          <View className="h-44 w-72 items-center justify-center bg-gray-100">
            <Ionicons name="image-outline" size={32} color="#9CA3AF" />
          </View>
        )}

        <View className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1">
          <Text className="text-xs font-semibold capitalize text-blue-600">
            {property.type}
          </Text>
        </View>

        {property.is_sold ? (
          <View className="absolute top-3 right-3 rounded-full bg-red-500 px-3 py-1">
            <Text className="text-xs font-semibold text-white">Sold</Text>
          </View>
        ) : null}
      </View>

      <View className="p-4">
        <Text
          numberOfLines={1}
          className="mb-1 text-base font-bold text-gray-800"
        >
          {property.title}
        </Text>

        <View className="mb-2 flex-row items-center gap-1">
          <Ionicons name="location-outline" size={16} color="#6B7280" />
          <Text numberOfLines={1} className="flex-1 text-sm text-gray-500">
            {property.address}, {property.city}
          </Text>
        </View>

        <View className="flex-row items-center justify-between">
          <Text className="text-base font-bold text-gray-900">
            {formatPrice(property.price)}
          </Text>

          <View className="flex-row items-center gap-3">
            <View className="flex-row items-center gap-1">
              <MaterialCommunityIcons
                name="bed-outline"
                size={16}
                color="#6B7280"
              />
              <Text className="text-sm font-medium text-gray-600">
                {property.bedrooms}
              </Text>
            </View>

            <View className="flex-row items-center gap-1">
              <MaterialCommunityIcons name="shower" size={16} color="#6B7280" />
              <Text className="text-sm font-medium text-gray-600">
                {property.bathrooms}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
