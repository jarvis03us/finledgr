import "@/global.css";
import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);

export default function Index() {
  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <Text className="font-bold mb-4">Index Page</Text>
      <Text className="font-sans-bold mb-4">Index Page</Text>
      <Link
        href="/onboarding"
        className="mt-4 p-4 rounded bg-primary text-white"
      >
        Get Started
      </Link>
      <Link
        className="mt-4 p-4 rounded bg-primary text-white"
        href="/(auth)/sign-in"
      >
        Sign In
      </Link>
      <Link
        className="mt-4 p-4 rounded bg-primary text-white"
        href="/(auth)/sign-up"
      >
        Sign up
      </Link>
      <Link href="/lessons/lesson_1">Lessons 1</Link>
    </SafeAreaView>
  );
}
