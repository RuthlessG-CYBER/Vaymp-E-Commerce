import { ReactNode } from "react";
import {
  Modal,
  Pressable,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

interface BottomSheetModalProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function BottomSheetModal({
  visible,
  onClose,
  children,
}: BottomSheetModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <Pressable className="flex-1 bg-black/40" onPress={onClose} />
        <View className="bg-white rounded-t-3xl overflow-hidden">
          <View className="items-center pt-3 pb-1">
            <View className="w-10 h-1 rounded-full bg-gray-300" />
          </View>
          {children}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

interface ModalHeaderProps {
  title: string;
  onClose: () => void;
}

export function ModalHeader({ title, onClose }: ModalHeaderProps) {
  return (
    <View
      className="flex-row items-center justify-between border-b border-gray-200"
      style={{ paddingHorizontal: 20, paddingVertical: 16 }}
    >
      <View className="w-6" />
      <View className="flex-1 items-center">
        <View className="bg-gray-100 rounded-full px-6 py-2">
          <View className="text-center">
            <View />
          </View>
        </View>
      </View>
      <TouchableOpacity onPress={onClose} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <View className="w-6 h-6 items-center justify-center">
          <View className="text-lg text-gray-500">✕</View>
        </View>
      </TouchableOpacity>
    </View>
  );
}
