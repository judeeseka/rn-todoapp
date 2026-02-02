import useTheme from "@/hooks/useTheme";
import { Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { toggleDarkMode } = useTheme();
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-5xl text-dark-200 font-bold">Welcome</Text>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text className="mt-4 p-2 border">Toggle theme</Text>
      </TouchableOpacity>
    </View>
  );
}
