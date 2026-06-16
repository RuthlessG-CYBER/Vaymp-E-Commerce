import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { PriceRange } from "../redux/catalogSlice";

interface FilterModalProps {
  visible: boolean;
  categories: string[];
  priceRange: PriceRange;
  sizes: string[];
  availableCategories: string[];
  onClose: () => void;
  onApply: (filters: {
    categories: string[];
    priceRange: PriceRange;
    sizes: string[];
  }) => void;
  onClear: () => void;
}

const PRICE_OPTIONS: { value: PriceRange; label: string }[] = [
  { value: "all", label: "All Prices" },
  { value: "under500", label: "Under ₹500" },
  { value: "500-1500", label: "₹500 - ₹1,500" },
  { value: "1500-3000", label: "₹1,500 - ₹3,000" },
  { value: "above3000", label: "Above ₹3,000" },
];

const SIZE_OPTIONS = ["S", "M", "L", "XL", "XXL"];

export default function FilterModal({
  visible,
  categories,
  priceRange,
  sizes,
  availableCategories,
  onClose,
  onApply,
  onClear,
}: FilterModalProps) {
  const [draftCategories, setDraftCategories] = useState(categories);
  const [draftPriceRange, setDraftPriceRange] = useState(priceRange);
  const [draftSizes, setDraftSizes] = useState(sizes);

  useEffect(() => {
    if (visible) {
      setDraftCategories(categories);
      setDraftPriceRange(priceRange);
      setDraftSizes(sizes);
    }
  }, [visible, categories, priceRange, sizes]);

  if (!visible) return null;

  const toggleCategory = (category: string) => {
    setDraftCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    );
  };

  const toggleSize = (size: string) => {
    setDraftSizes((current) =>
      current.includes(size)
        ? current.filter((item) => item !== size)
        : [...current, size],
    );
  };

  return (
    <View className="absolute inset-0 z-50">
      <TouchableOpacity
        activeOpacity={1}
        className="flex-1 bg-black/40"
        onPress={onClose}
      />
      <View className="bg-white rounded-t-3xl" style={{ maxHeight: "78%" }}>
        <View className="items-center pt-3 pb-2">
          <View className="w-10 h-1 rounded-full bg-gray-300" />
        </View>

        <View
          className="flex-row items-center justify-between border-b border-gray-200"
          style={{ paddingHorizontal: 20, paddingBottom: 16 }}
        >
          <Text className="text-lg font-bold text-gray-900">Filters</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}
        >
          <Text className="text-[13px] font-semibold text-gray-800 mt-4 mb-3">
            Category
          </Text>
          <View className="flex-row flex-wrap">
            {availableCategories.map((category) => {
              const isSelected = draftCategories.includes(category);

              return (
                <TouchableOpacity
                  key={category}
                  onPress={() => toggleCategory(category)}
                  className={`rounded-full border mr-2 mb-2 ${
                    isSelected
                      ? "bg-blue-50 border-blue-600"
                      : "bg-white border-gray-300"
                  }`}
                  style={{ paddingHorizontal: 14, paddingVertical: 8 }}
                >
                  <Text
                    className={`text-[12px] capitalize ${
                      isSelected
                        ? "text-blue-600 font-semibold"
                        : "text-gray-600"
                    }`}
                  >
                    {category}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text className="text-[13px] font-semibold text-gray-800 mt-5 mb-3">
            Price Range
          </Text>
          <View className="flex-row flex-wrap">
            {PRICE_OPTIONS.map((option) => {
              const isSelected = draftPriceRange === option.value;

              return (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => setDraftPriceRange(option.value)}
                  className={`rounded-full border mr-2 mb-2 ${
                    isSelected
                      ? "bg-blue-50 border-blue-600"
                      : "bg-white border-gray-300"
                  }`}
                  style={{ paddingHorizontal: 14, paddingVertical: 8 }}
                >
                  <Text
                    className={`text-[12px] ${
                      isSelected
                        ? "text-blue-600 font-semibold"
                        : "text-gray-600"
                    }`}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text className="text-[13px] font-semibold text-gray-800 mt-5 mb-3">
            Size
          </Text>
          <View className="flex-row flex-wrap">
            {SIZE_OPTIONS.map((size) => {
              const isSelected = draftSizes.includes(size);

              return (
                <TouchableOpacity
                  key={size}
                  onPress={() => toggleSize(size)}
                  className={`rounded-full border mr-2 mb-2 items-center justify-center ${
                    isSelected
                      ? "bg-blue-50 border-blue-600"
                      : "bg-white border-gray-300"
                  }`}
                  style={{ width: 44, height: 36 }}
                >
                  <Text
                    className={`text-[12px] ${
                      isSelected
                        ? "text-blue-600 font-semibold"
                        : "text-gray-600"
                    }`}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>

        <View
          className="flex-row border-t border-gray-200 bg-white"
          style={{ paddingHorizontal: 20, paddingVertical: 16, gap: 12 }}
        >
          <TouchableOpacity
            onPress={() => {
              setDraftCategories([]);
              setDraftPriceRange("all");
              setDraftSizes([]);
              onClear();
            }}
            className="flex-1 rounded-full border border-gray-300 items-center justify-center"
            style={{ paddingVertical: 14 }}
          >
            <Text className="font-semibold text-[14px] text-gray-700">
              Clear All
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              onApply({
                categories: draftCategories,
                priceRange: draftPriceRange,
                sizes: draftSizes,
              });
              onClose();
            }}
            className="flex-1 rounded-full bg-blue-600 items-center justify-center"
            style={{ paddingVertical: 14 }}
          >
            <Text className="font-semibold text-[14px] text-white">Apply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
