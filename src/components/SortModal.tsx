import { Text, TouchableOpacity, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { SortOption } from "../redux/catalogSlice";

interface SortModalProps {
  visible: boolean;
  selected: SortOption;
  onClose: () => void;
  onSelect: (option: SortOption) => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Customer Rating" },
  { value: "newest", label: "Newest First" },
];

export default function SortModal({
  visible,
  selected,
  onClose,
  onSelect,
}: SortModalProps) {
  if (!visible) return null;

  return (
    <View className="absolute inset-0 z-50">
      <TouchableOpacity
        activeOpacity={1}
        className="flex-1 bg-black/40"
        onPress={onClose}
      />
      <View className="bg-white rounded-t-3xl">
        <View className="items-center pt-3 pb-2">
          <View className="w-10 h-1 rounded-full bg-gray-300" />
        </View>

        <View
          className="flex-row items-center justify-between border-b border-gray-200"
          style={{ paddingHorizontal: 20, paddingBottom: 16 }}
        >
          <Text className="text-lg font-bold text-gray-900">Sort by</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <View style={{ paddingHorizontal: 20, paddingBottom: 32, paddingTop: 8 }}>
          {SORT_OPTIONS.map((option) => {
            const isSelected = selected === option.value;

            return (
              <TouchableOpacity
                key={option.value}
                onPress={() => {
                  onSelect(option.value);
                  onClose();
                }}
                className="flex-row items-center justify-between"
                style={{ paddingVertical: 14 }}
              >
                <Text
                  className={`text-[15px] ${
                    isSelected ? "font-semibold text-blue-600" : "text-gray-700"
                  }`}
                >
                  {option.label}
                </Text>
                {isSelected ? (
                  <Ionicons name="checkmark-circle" size={22} color="#2563EB" />
                ) : (
                  <View className="w-[22px] h-[22px] rounded-full border border-gray-300" />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}
