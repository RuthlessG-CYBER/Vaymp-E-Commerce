import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { Text, TouchableOpacity, View } from "react-native";
import { BagItem } from "../redux/bagSlice";
import { getOldPrice, getProductPrice } from "../utils/pricing";

interface BagItemCardProps {
  item: BagItem;
  bgColor: string;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export default function BagItemCard({
  item,
  bgColor,
  onIncrease,
  onDecrease,
  onRemove,
}: BagItemCardProps) {
  const currentPrice = getProductPrice(item.price);
  const oldPrice = getOldPrice(currentPrice);
  const itemTotal = currentPrice * item.quantity;

  return (
    <View className="mb-5 flex-row items-center justify-center border-b-1 border-black pb-3">
      <View
        className="items-center justify-center overflow-hidden rounded-xl"
        style={{ backgroundColor: bgColor, width: 92, height: 118 }}
      >
        <Image
          source={item.image}
          style={{ width: 66, height: 90 }}
          contentFit="contain"
        />
      </View>

      <View
        className="flex-1 justify-between"
        style={{ marginLeft: 12, paddingVertical: 1 }}
      >
        <View>
          <View className="flex-row items-start justify-between">
            <View className="flex-1" style={{ marginRight: 8 }}>
              <Text
                className="text-[10px] font-semibold uppercase text-gray-500"
                numberOfLines={1}
              >
                {item.category}
              </Text>
              <Text
                className="mt-1 text-[14px] font-bold text-[#222]"
                numberOfLines={2}
              >
                {item.title}
              </Text>
            </View>
            <TouchableOpacity
              onPress={onRemove}
              className="h-8 w-8 items-center justify-center rounded-full bg-gray-50"
            >
              <Ionicons name="trash-outline" size={17} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <View className="mt-1 flex-row items-end">
            <Text className="text-[16px] font-bold text-black">
              ₹{currentPrice}
            </Text>
            <Text className="ml-2 text-[11px] text-gray-400 line-through">
              ₹{oldPrice}
            </Text>
          </View>
        </View>

        <View className="mt-1 flex-row items-center justify-between">
          <Text className="text-[12px] font-semibold text-gray-500">
            ₹{itemTotal} total
          </Text>

          <View className="flex-row items-center rounded-full border border-gray-200 bg-gray-50 p-1">
            <TouchableOpacity
              onPress={onDecrease}
              className="h-8 w-8 items-center justify-center rounded-full bg-white"
            >
              <Ionicons name="remove" size={15} color="#374151" />
            </TouchableOpacity>
            <Text className="w-8 text-center text-[14px] font-bold text-gray-900">
              {item.quantity}
            </Text>
            <TouchableOpacity
              onPress={onIncrease}
              className="h-8 w-8 items-center justify-center rounded-full bg-blue-600"
            >
              <Ionicons name="add" size={15} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
