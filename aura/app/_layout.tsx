import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";

import "@/global.css";
import { useEffect } from "react";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "sans-regular": require("../assets/fonts/BeVietnamPro-Regular.ttf"),
    "sans-medium": require("../assets/fonts/BeVietnamPro-Medium.ttf"),
    "sans-semibold": require("../assets/fonts/BeVietnamPro-SemiBold.ttf"),
    "sans-bold": require("../assets/fonts/BeVietnamPro-Bold.ttf"),
    "sans-black": require("../assets/fonts/BeVietnamPro-Black.ttf"),
    "sans-extrabold": require("../assets/fonts/BeVietnamPro-ExtraBold.ttf"),
    "sans-light": require("../assets/fonts/BeVietnamPro-Light.ttf"),
    "sans-thin": require("../assets/fonts/BeVietnamPro-Thin.ttf"),
    "sans-extralight": require("../assets/fonts/BeVietnamPro-ExtraLight.ttf"),
    "sans-space-grotesk-bold": require("../assets/fonts/SpaceGrotesk-Bold.ttf"),
    "sans-space-grotesk-regular": require("../assets/fonts/SpaceGrotesk-Regular.ttf"),
    "sans-space-grotesk-medium": require("../assets/fonts/SpaceGrotesk-Medium.ttf"),
    "sans-space-grotesk-light": require("../assets/fonts/SpaceGrotesk-Light.ttf"),
    "sans-space-grotesk-semibold": require("../assets/fonts/SpaceGrotesk-SemiBold.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;
  return <Stack screenOptions={{ headerShown: false }} />;
}
