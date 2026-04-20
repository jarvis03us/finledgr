import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";

import "@/global.css";
import { useEffect } from "react";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "sans-regular": require("../assets/fonts/Poppins-Regular.ttf"),
    "sans-medium": require("../assets/fonts/Poppins-Medium.ttf"),
    "sans-semibold": require("../assets/fonts/Poppins-SemiBold.ttf"),
    "sans-bold": require("../assets/fonts/Poppins-Bold.ttf"),
    "sans-black": require("../assets/fonts/Poppins-Black.ttf"),
    "sans-extrabold": require("../assets/fonts/Poppins-ExtraBold.ttf"),
    "sans-light": require("../assets/fonts/Poppins-Light.ttf"),
    "sans-thin": require("../assets/fonts/Poppins-Thin.ttf"),
    "sans-extralight": require("../assets/fonts/Poppins-ExtraLight.ttf"),
    "sans-italic": require("../assets/fonts/Poppins-Italic.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;
  return <Stack screenOptions={{ headerShown: false }} />;
}
