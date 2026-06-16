import { View } from "react-native";
import ProductCardSkeleton from "./ProductCardSkeleton";

interface ProductListFooterSkeletonProps {
  cardWidth: number;
  columnGap: number;
  horizontalPadding: number;
}

export default function ProductListFooterSkeleton({
  cardWidth,
  columnGap,
  horizontalPadding,
}: ProductListFooterSkeletonProps) {
  return (
    <View
      className="flex-row"
      style={{
        gap: columnGap,
        paddingHorizontal: horizontalPadding,
        paddingTop: 4,
      }}
    >
      <ProductCardSkeleton cardWidth={cardWidth} />
      <ProductCardSkeleton cardWidth={cardWidth} />
    </View>
  );
}
