import { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import ProductCard from "../src/components/ProductCard";
import SortModal from "../src/components/SortModal";
import FilterModal from "../src/components/FilterModal";
import { Product } from "../src/types/product";
import { fetchProducts } from "../src/api/productApi";
import { useAppDispatch, useAppSelector } from "../src/redux/hooks";
import { addToBag } from "../src/redux/bagSlice";
import {
  resetFilters,
  setCategories,
  setPriceRange,
  setSizes,
  setSortBy,
} from "../src/redux/catalogSlice";
import {
  selectActiveFilterCount,
  selectBagCount,
} from "../src/redux/selectors";
import { filterProducts, sortProducts } from "../src/utils/productFilters";
import {
  ProductGridSkeleton,
  ProductListFooterSkeleton,
} from "../src/components/skeletons";
import Octicons from "@expo/vector-icons/Octicons";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";

const PRODUCTS_PER_PAGE = 10;
const HORIZONTAL_PADDING = 20;
const COLUMN_GAP = 12;
const NUM_COLUMNS = 2;

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH =
  (SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - COLUMN_GAP * (NUM_COLUMNS - 1)) /
  NUM_COLUMNS;

const cardColors = [
  "#F3F0FF",
  "#FFE4E6",
  "#DBEAFE",
  "#FEF3C7",
  "#DCFCE7",
  "#FCE7F3",
];

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const bagCount = useAppSelector(selectBagCount);
  const activeFilterCount = useAppSelector(selectActiveFilterCount);
  const { sortBy, categories, priceRange, sizes } = useAppSelector(
    (state) => state.catalog,
  );

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_PAGE);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [sortModalVisible, setSortModalVisible] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);

  const filteredProducts = useMemo(() => {
    const filtered = filterProducts(allProducts, categories, priceRange);
    return sortProducts(filtered, sortBy);
  }, [allProducts, categories, priceRange, sortBy]);

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount],
  );

  const availableCategories = useMemo(
    () => [...new Set(allProducts.map((product) => product.category))].sort(),
    [allProducts],
  );

  const loadProducts = async () => {
    try {
      const data = await fetchProducts();
      setAllProducts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    setVisibleCount(PRODUCTS_PER_PAGE);
  }, [sortBy, categories, priceRange, sizes]);

  const loadMoreProducts = () => {
    if (loadingMore) return;
    if (visibleCount >= filteredProducts.length) return;

    setLoadingMore(true);

    setTimeout(() => {
      setVisibleCount((current) => current + PRODUCTS_PER_PAGE);
      setLoadingMore(false);
    }, 500);
  };

  const handleAddToBag = (product: Product) => {
    dispatch(addToBag(product));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  if (loading) {
    return (
      <ProductGridSkeleton
        cardWidth={CARD_WIDTH}
        columnGap={COLUMN_GAP}
        horizontalPadding={HORIZONTAL_PADDING}
      />
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top", "left", "right"]}>
      <StatusBar style="dark" backgroundColor="#f3f4f6" />
      <View className="bg-gray-100 border-b border-gray-200">
        <View
          className="flex-row items-center justify-between"
          style={{ paddingHorizontal: HORIZONTAL_PADDING, paddingVertical: 12 }}
        >
          <View className="flex-row items-center flex-1 mr-3">
            <Ionicons name="chevron-back-outline" size={26} color="black" />
            <Image
              source={require("../assets/Vaymp/v 1.png")}
              style={{ width: 40, height: 50, marginLeft: 12 }}
              contentFit="contain"
            />
            <Text
              className="text-2xl font-bold flex-shrink"
              style={{ marginLeft: 8 }}
              numberOfLines={1}
            >
              T-shirts
            </Text>
          </View>
          <View className="flex-row items-center">
            <Octicons name="search" size={24} color="black" />
            <SimpleLineIcons
              name="heart"
              size={24}
              color="black"
              style={{ marginLeft: 20 }}
            />
            <TouchableOpacity
              onPress={() => router.push("/bag")}
              className="relative"
              style={{ marginLeft: 20 }}
            >
              <SimpleLineIcons name="handbag" size={24} color="black" />
              {bagCount > 0 ? (
                <View className="absolute -top-1 -right-2 bg-blue-600 rounded-full w-[18px] h-[18px] items-center justify-center">
                  <Text className="text-white text-[10px] font-bold">
                    {bagCount > 99 ? "99+" : bagCount}
                  </Text>
                </View>
              ) : null}
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <FlatList
        data={visibleProducts}
        numColumns={NUM_COLUMNS}
        keyExtractor={(item) => item.id.toString()}
        columnWrapperStyle={{
          gap: COLUMN_GAP,
          paddingHorizontal: HORIZONTAL_PADDING,
        }}
        contentContainerStyle={{
          paddingBottom: 80,
          flexGrow: visibleProducts.length === 0 ? 1 : undefined,
        }}
        ListHeaderComponent={
          <View
            style={{
              paddingHorizontal: HORIZONTAL_PADDING,
              paddingVertical: 12,
            }}
          >
            <Text className="text-gray-500 text-[12px] font-medium">
              Showing{" "}
              <Text className="text-blue-600 font-medium">
                {filteredProducts.length} results
              </Text>
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-20">
            <Ionicons name="shirt-outline" size={48} color="#D1D5DB" />
            <Text className="text-gray-500 mt-3 text-center">
              No products match your filters.
            </Text>
            <TouchableOpacity
              onPress={() => dispatch(resetFilters())}
              className="mt-4"
            >
              <Text className="text-blue-600 font-semibold">Clear filters</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item, index }) => (
          <ProductCard
            product={item}
            index={index}
            bgColor={cardColors[index % cardColors.length]}
            cardWidth={CARD_WIDTH}
            onAddToBag={() => handleAddToBag(item)}
          />
        )}
        onEndReached={loadMoreProducts}
        onEndReachedThreshold={0.3}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          loadingMore ? (
            <ProductListFooterSkeleton
              cardWidth={CARD_WIDTH}
              columnGap={COLUMN_GAP}
              horizontalPadding={HORIZONTAL_PADDING}
            />
          ) : null
        }
      />

      <View
        className="absolute bottom-3 left-0 right-0 items-center"
        style={{ paddingBottom: Platform.OS === "android" ? 4 : 0 }}
      >
        <View
          className="bg-white rounded-full flex-row items-center shadow-lg border border-gray-200"
          style={{
            paddingHorizontal: 80,
            paddingVertical: 14,
            elevation: 5,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
          }}
        >
          <TouchableOpacity
            onPress={() => setSortModalVisible(true)}
            className="flex-row items-center border-r border-gray-300"
            style={{ paddingRight: 25 }}
          >
            <View className="flex-row items-center">
              <Octicons name="arrow-up" size={14} color="#3b82f6" />
              <Octicons
                name="arrow-down"
                size={14}
                color="#3b82f6"
                style={{ marginLeft: -4 }}
              />
            </View>
            <Text
              className="font-semibold text-[15px] text-gray-800 tracking-wide"
              style={{ marginLeft: 8 }}
            >
              Sort by
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setFilterModalVisible(true)}
            className="flex-row items-center relative"
            style={{ paddingLeft: 25 }}
          >
            <Ionicons name="options-outline" size={18} color="#3b82f6" />
            <Text
              className="font-semibold text-[15px] text-gray-800 tracking-wide"
              style={{ marginLeft: 8 }}
            >
              Filters
            </Text>
            {activeFilterCount > 0 ? (
              <View className="w-1.5 h-1.5 rounded-full bg-blue-600 absolute top-0.5 right-[-8px]" />
            ) : null}
          </TouchableOpacity>
        </View>
      </View>

      <SortModal
        visible={sortModalVisible}
        selected={sortBy}
        onClose={() => setSortModalVisible(false)}
        onSelect={(option) => dispatch(setSortBy(option))}
      />

      <FilterModal
        visible={filterModalVisible}
        categories={categories}
        priceRange={priceRange}
        sizes={sizes}
        availableCategories={availableCategories}
        onClose={() => setFilterModalVisible(false)}
        onApply={(filters) => {
          dispatch(setCategories(filters.categories));
          dispatch(setPriceRange(filters.priceRange));
          dispatch(setSizes(filters.sizes));
        }}
        onClear={() => dispatch(resetFilters())}
      />
    </SafeAreaView>
  );
}
