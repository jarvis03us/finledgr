import "@/global.css";
import { Text, View } from "react-native";
import { Link } from "expo-router";
import Logo from "@/assets/images/logo2.svg";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <View className="flex-1 items-center justify-center">
        <Logo />
        <Text className="text-5xl font-extralight mt-3 text-primary">
          FinLedgr
        </Text>
        <Text className="">
          Wealth is the ability to fully experience life.
        </Text>
        <Link
          href="/(auth)/sign-in"
          className="rounded bg-primary text-white p-4"
        >
          Sign In
        </Link>
        <Link
          href="/(auth)/sign-up"
          className="mt-4 rounded bg-primary text-white p-4"
        >
          Sign Up
        </Link>
        <Link
          href={{
            pathname: "/(tabs)/expenses/[id]",
            params: { id: "claude" },
          }}
        >
          Claude max
        </Link>
      </View>
    </View>
  );
}
