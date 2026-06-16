import { View } from "react-native";
import SkeletonBlock from "./SkeletonBlock";

export default function AppLoadingSkeleton() {
  return (
    <View
      className="flex-1 items-center justify-center bg-white"
      style={{ paddingHorizontal: 32 }}
    >
      <SkeletonBlock
        style={{
          width: 72,
          height: 72,
          borderRadius: 18,
          marginBottom: 22,
        }}
      />
      <SkeletonBlock
        style={{
          width: "58%",
          height: 18,
          borderRadius: 9,
          marginBottom: 10,
        }}
      />
      <SkeletonBlock style={{ width: "38%", height: 12, borderRadius: 6 }} />
    </View>
  );
}
