import { HOME_USER } from "@/constants/data";
import { Bell } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import React from "react";

const Header = () => {
  return (
    <View className=" px-4 flex-row items-center justify-between min-w-0 shrink-0">
      <View>
        <Text className="text-gray-500 uppercase font-sans-space-grotesk-semibold text-md p-1">
          Chào buổi sáng,{" "}
          <Text className="font-sans-space-grotesk-bold text-accent">
            {HOME_USER[0].name}!
          </Text>
        </Text>
        <Text className="text-black font-sans-space-grotesk-bold text-2xl p-1">
          Hôm nay bạn sẽ học gì?
        </Text>
      </View>
      <View>
        <Pressable className="p-3 bg-primary rounded-2xl border-2 shadow-1 border-black">
          <Bell size={24} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
};

export default Header;
