import dayjs from "dayjs";
import { Lightbulb, Play } from "lucide-react-native";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { QUOTES } from "../../constants/data";

const DailyQuote = () => {
  const today = dayjs().format("DD/MM");

  return (
    <View className="mt-1">
      <View className="px-2 my-4 flex-row items-center justify-between gap-2">
        <Text className="font-sans-bold text-lg text-gray-600 uppercase shrink-0">
          Câu nói hôm nay
        </Text>
        <Text className="text-primary font-bold px-2.5 py-1 bg-sub-background rounded-3xl border-2 border-primary">
          {today}
        </Text>
      </View>
      <View className=" bg-primary rounded-4xl p-4 sm:p-7  border-2 shadow-1 border-black">
        <View
          className="rounded-full size-32 bg-white/10 absolute overflow-hidden"
          style={{ top: -20, right: -20 }}
        />
        <View className="mt-2">
          <Text className="font-sans-space-grotesk-bold text-6xl text-gray-400">
            "
          </Text>
          <Text className="font-sans-space-grotesk-bold text-2xl text-white">
            {QUOTES[0].text_en}
          </Text>
          <Text className="text-gray-300 text-sm font-bold mt-1 ">
            - {QUOTES[0].attribution}
          </Text>
          <Text className="text-white text-md font-bold mt-1 italic p-3 bg-white/20 rounded-lg">
            {QUOTES[0].text_vi}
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
    </View>
  );
};

export default DailyQuote;
