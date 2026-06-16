import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { Text, TouchableOpacity, View } from "react-native";
import { Product } from "../types/product";
import { getDiscount, getOldPrice, getProductPrice } from "../utils/pricing";

interface ProductCardProps {
  product: Product;
  index: number;
  bgColor: string;
  cardWidth: number;
  onAddToBag: () => void;
}

export default function ProductCard({
  product,
  bgColor,
  cardWidth,
  onAddToBag,
}: ProductCardProps) {
  const currentPrice = getProductPrice(product.price);
  const oldPrice = getOldPrice(currentPrice);
  const discount = getDiscount(currentPrice, oldPrice);
  const imageHeight = cardWidth * 1.15;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={{ width: cardWidth, marginBottom: 20 }}
    >
      <View
        className="rounded-2xl border border-gray-200 items-center justify-center overflow-hidden"
        style={{
          backgroundColor: bgColor,
          width: cardWidth,
          aspectRatio: 0.7,
        }}
      >
        <Image
          source={product.image}
          style={{ width: cardWidth * 0.72, height: imageHeight }}
          contentFit="contain"
        />
        <TouchableOpacity
          className="absolute top-2 right-2"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="heart-outline" size={20} color="#8A8A8A" />
        </TouchableOpacity>
      </View>

      <Text
        className="font-bold text-[14px] mt-2 text-[#222]"
        numberOfLines={1}
      >
        {product.title.split(" ")[0]}
      </Text>

      <Text className="text-[11px] text-[#666]" numberOfLines={1}>
        {product.title}
      </Text>

      <View className="flex-row items-center mt-1 flex-wrap justify-between">
        <Text className="font-bold text-[16px] text-black">
          ₹{currentPrice}
        </Text>
        <TouchableOpacity onPress={onAddToBag} className="mt-1">
          <Text className="text-[12px] font-semibold text-[#444]">
            TRY | BUY
          </Text>
        </TouchableOpacity>
      </View>
      <View className="flex-row items-center mt-1 flex-wrap justify-start gap-2">
        <Text className="text-[12px] text-gray-400 line-through">
          ₹{oldPrice}
        </Text>

        <Text className="text-[10px] text-blue-600 font-medium">
          {discount}% OFF
        </Text>
      </View>
    </TouchableOpacity>
  );
}
