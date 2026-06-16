import { FlatList, Platform, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import Ionicons from "@expo/vector-icons/Ionicons";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";
import BagItemCard from "../src/components/BagItemCard";
import { useAppDispatch, useAppSelector } from "../src/redux/hooks";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromBag,
} from "../src/redux/bagSlice";
import {
  selectBagCount,
  selectBagItems,
  selectBagTotal,
} from "../src/redux/selectors";
import { Image } from "expo-image";

const HORIZONTAL_PADDING = 20;

const cardColors = [
  "#F3F0FF",
  "#FFE4E6",
  "#DBEAFE",
  "#FEF3C7",
  "#DCFCE7",
  "#FCE7F3",
];

export default function BagScreen() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectBagItems);
  const bagCount = useAppSelector(selectBagCount);
  const bagTotal = useAppSelector(selectBagTotal);

  return (
    <SafeAreaView
      className="flex-1 bg-gray-50"
      edges={["top", "left", "right"]}
    >
      <StatusBar style="dark" backgroundColor="#f3f4f6" />

      <View className="bg-gray-100 border-b border-gray-200">
        <View
          className="flex-row items-center justify-between"
          style={{ paddingHorizontal: HORIZONTAL_PADDING, paddingVertical: 12 }}
        >
          <View className="flex-row items-center flex-1">
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="chevron-back-outline" size={26} color="black" />
            </TouchableOpacity>
            <Text className="text-xl font-bold" style={{ marginLeft: 12 }}>
              My Bag
            </Text>
            {bagCount > 0 ? (
              <View
                className="bg-blue-600 rounded-full items-center justify-center"
                style={{
                  marginLeft: 8,
                  minWidth: 22,
                  height: 22,
                  paddingHorizontal: 6,
                }}
              >
                <Text className="text-white text-[11px] font-bold">
                  {bagCount}
                </Text>
              </View>
            ) : null}
          </View>
          <SimpleLineIcons name="handbag" size={24} color="black" />
        </View>
      </View>

      {items.length === 0 ? (
        <View
          className="flex-1 items-center justify-center"
          style={{ paddingHorizontal: 40 }}
        >
          <View
            className="items-center rounded-2xl border border-gray-200 bg-white shadow-sm"
            style={{
              width: "100%",
              paddingHorizontal: 24,
              paddingVertical: 28,
              elevation: 2,
              shadowColor: "#111827",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.06,
              shadowRadius: 10,
            }}
          >
            <View className="mb-3">
              <Image
                source={require("../assets/Vaymp/oops.png")}
                contentFit="contain"
                style={{ width: 120, height: 20 }}
              />
            </View>
            <View
              className="mb-5 items-center justify-center rounded-2xl bg-blue-50"
              style={{ width: 148, height: 148 }}
            >
              <Image
                source={require("../assets/Vaymp/cart.png")}
                contentFit="contain"
                style={{ width: 112, height: 112 }}
              />
            </View>
            <Text className="mb-2 text-[16px] font-bold text-gray-900">
              Your bag is empty
            </Text>
            <Text className="mb-6 text-center text-sm font-medium text-gray-500">
              Add items to build your first order.
            </Text>
            <TouchableOpacity
              onPress={() => router.back()}
              className="w-full items-center rounded-full bg-blue-600"
              style={{ paddingHorizontal: 25, paddingVertical: 13 }}
            >
              <Text className="text-[15px] font-semibold text-white">
                Continue Shopping
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: HORIZONTAL_PADDING,
              paddingTop: 12,
              paddingBottom: 100,
            }}
            ListHeaderComponent={
              <View className="mb-6 flex-row items-center justify-between">
                <Text className="text-[13px] font-semibold text-gray-500">
                  {bagCount} {bagCount === 1 ? "item" : "items"} in your bag
                </Text>
                <TouchableOpacity onPress={() => router.back()}>
                  <Text className="text-[13px] font-bold text-blue-600">
                    Add more
                  </Text>
                </TouchableOpacity>
              </View>
            }
            renderItem={({ item, index }) => (
              <BagItemCard
                item={item}
                bgColor={cardColors[index % cardColors.length]}
                onIncrease={() => dispatch(increaseQuantity(item.id))}
                onDecrease={() => dispatch(decreaseQuantity(item.id))}
                onRemove={() => dispatch(removeFromBag(item.id))}
              />
            )}
          />

          <View
            className="absolute bottom-0 left-0 right-0 border-t border-gray-200 bg-white"
            style={{
              paddingHorizontal: HORIZONTAL_PADDING,
              paddingTop: 12,
              paddingBottom: Platform.OS === "android" ? 18 : 28,
              elevation: 6,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: -2 },
              shadowOpacity: 0.06,
              shadowRadius: 6,
            }}
          >
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-[11px] font-semibold uppercase text-gray-400">
                  Total
                </Text>
                <Text className="mt-0.5 text-[20px] font-bold text-gray-900">
                  ₹{bagTotal}
                </Text>
              </View>
              <TouchableOpacity
                className="items-center justify-center rounded-full bg-blue-600 px-8 py-3"              >
                <Text className="ml-2 text-[15px] font-bold text-white">
                  Proceed to pay
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
