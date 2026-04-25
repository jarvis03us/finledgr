import { Lightbulb, Play, Star } from "lucide-react-native";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { QUOTES } from "../../constants/data";

const DailyQuote = () => {
  return (
    <View className=" bg-white rounded-4xl p-7 mt-1 border-3 shadow-1 border-black">
      <Text>
        <View className="bg-accent px-3 py-1 border-3 border-black rounded-md flex-1 flex-row items-center gap-2">
          <Star size={16} color="#fff" />
          <Text className="font-sans-space-grotesk-bold uppercase text-white text-sm">
            Câu nói hôm nay
          </Text>
        </View>
      </Text>
      <View className="mt-4">
        <Text className="font-sans-extrabold text-3xl">
          "{QUOTES[0].quote}"
        </Text>
        <Text className="text-primary text-md font-bold mt-1 px-3">
          {QUOTES[0].translate}
        </Text>
      </View>
      <View className="flex-row gap-4 justify-center">
        <Pressable className="mt-6 py-3 px-3 bg-primary rounded-xl border-2 border-black shadow-1 items-center flex-row gap-2">
          <Play size={16} color="#fff" />
          <Text className="font-sans-bold text-white">Nghe phát âm</Text>
        </Pressable>
        <Pressable className="mt-6 py-3 px-3 bg-white rounded-xl border-2 border-black shadow-1 items-center flex-row gap-2">
          <Lightbulb size={16} color="#000" />
          <Text className="font-sans-bold text-black">Giải thích</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default DailyQuote;
