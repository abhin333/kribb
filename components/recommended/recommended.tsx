import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import formatPrice from "../../lib/const";
import { Property } from "../../types";

export default function RecommendedCard({
  property,
  onUnsave,
  onToggleSave,
  showSave = true,
  isSaved = false,
}: {
  property: Property;
  onUnsave?: () => void;
  onToggleSave?: (nextSaved: boolean) => void | Promise<void>;
  showSave?: boolean;
  isSaved?: boolean;
}) {
  const router = useRouter();
  const imageUri = property.images?.[0];
  const [saved, setSaved] = useState(isSaved);

  useEffect(() => {
    setSaved(isSaved);
  }, [isSaved]);

  const handleWishlistPress = async (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    const nextSaved = !saved;
    setSaved(nextSaved);

    if (!nextSaved && onUnsave) {
      onUnsave();
    }

    if (onToggleSave) {
      await onToggleSave(nextSaved);
    }
  };

  return (
    <TouchableOpacity
      className="mb-3 w-full flex-row items-center overflow-hidden rounded-2xl bg-white p-2.5"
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
      <View className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100">
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            className="h-full w-full"
            resizeMode="cover"
          />
        ) : (
          <View className="h-full w-full items-center justify-center bg-gray-100">
            <Ionicons name="image-outline" size={24} color="#9CA3AF" />
          </View>
        )}

        {property.is_sold ? (
          <View className="absolute bottom-1 left-1 rounded-full bg-red-500 px-1.5 py-0.5">
            <Text className="text-[10px] font-semibold text-white">Sold</Text>
          </View>
        ) : null}
      </View>

      <View className="ml-3 flex-1 justify-between">
        <View>
          <View className="flex-row items-start justify-between gap-2">
            <Text
              numberOfLines={1}
              className="flex-1 text-base font-bold text-gray-800"
            >
              {property.title}
            </Text>

            {showSave ? (
              <TouchableOpacity onPress={handleWishlistPress} hitSlop={8}>
                <Ionicons
                  name={saved ? "heart" : "heart-outline"}
                  size={20}
                  color={saved ? "#EF4444" : "#6B7280"}
                />
              </TouchableOpacity>
            ) : null}
          </View>

          <Text className="mt-0.5 text-xs font-semibold capitalize text-blue-600">
            {property.type}
          </Text>

          <View className="mt-1 flex-row items-center gap-1">
            <Ionicons name="location-outline" size={14} color="#6B7280" />
            <Text numberOfLines={1} className="flex-1 text-xs text-gray-500">
              {property.address}, {property.city}
            </Text>
          </View>
        </View>

        <View className="mt-2 flex-row items-center justify-between">
          <Text className="text-sm font-bold text-gray-900">
            {formatPrice(property.price)}
          </Text>

          <View className="flex-row items-center gap-2.5">
            <View className="flex-row items-center gap-1">
              <MaterialCommunityIcons
                name="bed-outline"
                size={15}
                color="#6B7280"
              />
              <Text className="text-xs font-medium text-gray-600">
                {property.bedrooms}
              </Text>
            </View>

            <View className="flex-row items-center gap-1">
              <MaterialCommunityIcons
                name="land-plots-circle"
                size={15}
                color="#6B7280"
              />
              <Text className="text-xs font-medium text-gray-600">
                {property.area_sqft} ft²
              </Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
