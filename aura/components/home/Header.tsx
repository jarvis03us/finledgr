import { HOME_USER } from "@/constants/data";
import { Globe } from "lucide-react-native";
import { Text, View } from "react-native";

import React from "react";

const Header = () => {
  return (
    <View className="bg-black pt-6 pb-6 px-4">
      <View className="home-user flex-row items-center gap-4 mb-4">
        <View
          className=" bg-accent rounded-2xl w-12 h-12
           items-center justify-center"
        >
          <Globe size={26} color="#fff" />
        </View>
        <Text className="font-extrabold text-2xl text-white">GoGlobal</Text>
      </View>
      <View>
        <Text className="text-gray-300 uppercase font-sans-space-grotesk-semibold text-md p-1">
          Chào buổi sáng
        </Text>
        <Text className="text-white text-3xl font-sans-space-grotesk-bold mb-1 p-1">
          Xin chào,{" "}
          <Text className="font-sans-space-grotesk-bold text-accent">
            {HOME_USER[0].name}!
          </Text>
        </Text>
        <Text className="text-gray-300 font-sans-space-grotesk-light text-md p-1">
          Hôm nay bạn sẽ học gì?
        </Text>
      </View>
    </View>
  );
};

export default Header;
