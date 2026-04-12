import { View, Text } from "react-native";
import React from "react";
import { useLocalSearchParams, Link } from "expo-router";

const ExpensesDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View>
      <Text>ExpensesDetails: {id}</Text>
      <Link href="/index">Go back</Link>
    </View>
  );
};

export default ExpensesDetails;
