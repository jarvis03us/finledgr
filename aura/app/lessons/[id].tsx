import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const LessonDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>LessonDetails: {id}</Text>
    </View>
  );
};

export default LessonDetails;
