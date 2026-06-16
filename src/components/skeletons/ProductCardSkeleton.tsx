import { View } from "react-native";
import SkeletonBlock from "./SkeletonBlock";

interface ProductCardSkeletonProps {
  cardWidth: number;
}

export default function ProductCardSkeleton({
  cardWidth,
}: ProductCardSkeletonProps) {
  return (
    <View style={{ width: cardWidth, marginBottom: 20 }}>
      <SkeletonBlock
        style={{
          width: cardWidth,
          aspectRatio: 0.7,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: "#E5E7EB",
          backgroundColor: "#F3F4F6",
        }}
      />

      <SkeletonBlock
        style={{
          width: cardWidth * 0.48,
          height: 14,
          borderRadius: 7,
          marginTop: 10,
        }}
      />
      <SkeletonBlock
        style={{
          width: cardWidth * 0.82,
          height: 11,
          borderRadius: 6,
          marginTop: 8,
        }}
      />

      <View
        className="flex-row items-center justify-between"
        style={{ marginTop: 8 }}
      >
        <SkeletonBlock style={{ width: 52, height: 16, borderRadius: 8 }} />
        <SkeletonBlock style={{ width: 64, height: 12, borderRadius: 6 }} />
      </View>

      <View className="flex-row items-center" style={{ gap: 8, marginTop: 8 }}>
        <SkeletonBlock style={{ width: 44, height: 12, borderRadius: 6 }} />
        <SkeletonBlock style={{ width: 52, height: 10, borderRadius: 5 }} />
      </View>
    </View>
  );
}
