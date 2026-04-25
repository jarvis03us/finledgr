import "@/global.css";
import { styled } from "nativewind";
import { View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import DailyQuote from "../../components/home/DailyQuote";
import Header from "../../components/home/Header";
const SafeAreaView = styled(RNSafeAreaView);

export default function Index() {
  return (
    <SafeAreaView className="bg-background flex-1">
      <Header />
      <View className="p-4">
        <DailyQuote />
      </View>
    </SafeAreaView>
  );
}
