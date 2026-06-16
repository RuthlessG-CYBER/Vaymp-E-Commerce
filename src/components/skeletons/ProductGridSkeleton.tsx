import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import ProductCardSkeleton from "./ProductCardSkeleton";
import SkeletonBlock from "./SkeletonBlock";

interface ProductGridSkeletonProps {
  cardWidth: number;
  columnGap: number;
  count?: number;
  horizontalPadding: number;
}

export default function ProductGridSkeleton({
  cardWidth,
  columnGap,
  count = 6,
  horizontalPadding,
}: ProductGridSkeletonProps) {
  const rows = Array.from({ length: Math.ceil(count / 2) }, (_, rowIndex) =>
    Array.from({ length: 2 }, (_, columnIndex) => rowIndex * 2 + columnIndex),
  );

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top", "left", "right"]}>
      <StatusBar style="dark" backgroundColor="#f3f4f6" />
      <View className="bg-gray-100 border-b border-gray-200">
        <View
          className="flex-row items-center justify-between"
          style={{ paddingHorizontal: horizontalPadding, paddingVertical: 12 }}
        >
          <View className="flex-row items-center flex-1 mr-3">
            <SkeletonBlock
              style={{ width: 26, height: 26, borderRadius: 13 }}
            />
            <SkeletonBlock
              style={{
                width: 40,
                height: 50,
                borderRadius: 10,
                marginLeft: 12,
              }}
            />
            <SkeletonBlock
              style={{
                width: 108,
                height: 24,
                borderRadius: 8,
                marginLeft: 8,
              }}
            />
          </View>

          <View className="flex-row items-center">
            {[0, 1, 2].map((item) => (
              <SkeletonBlock
                key={item}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  marginLeft: item === 0 ? 0 : 20,
                }}
              />
            ))}
          </View>
        </View>
      </View>

      <View
        style={{ paddingHorizontal: horizontalPadding, paddingVertical: 12 }}
      >
        <SkeletonBlock style={{ width: 118, height: 12, borderRadius: 6 }} />
      </View>

      <View style={{ paddingHorizontal: horizontalPadding }}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} className="flex-row" style={{ gap: columnGap }}>
            {row.map((itemIndex) =>
              itemIndex < count ? (
                <ProductCardSkeleton key={itemIndex} cardWidth={cardWidth} />
              ) : null,
            )}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}
