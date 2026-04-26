import React from "react";
import { Text, View } from "react-native";
import { HOME_USER } from "../../constants/data";

const Progress = () => {
  return (
    <View className=" bg-white rounded-4xl p-4 sm:p-7 mt-1 border-2 shadow-1 border-black flex-row items-center justify-between">
      <View className="flex-row items-center border-2 border-black rounded-xl bg-background p-3 gap-2 self-start">
        <Text className="font-sans-bold text-2xl text-gray-300">🔥</Text>
        <Text className="font-sans-bold text-3xl text-black">7</Text>
        <Text className="font-sans-bold text-lg text-gray-400">ngày</Text>
      </View>
      <View>
        <Text className="font-sans-bold text-md text-gray-600">
          Hành trình của {HOME_USER[0].name}
        </Text>
        <Text className="font-sans-bold text-2xl text-black">340 / 500 XP</Text>
      </View>
    </View>
  );
};

export default Progress;
