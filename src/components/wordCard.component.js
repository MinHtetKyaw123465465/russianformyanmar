import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export const WordCard = ({ word, isRussian }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() =>
        navigation.navigate("WordDetail", {
          word,
        })
      }
    >
      {isRussian ? (
        <Text style={styles.russianText}>{word.russian}</Text>
      ) : (
        <Text style={styles.russianText}>{word.myanmar}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "white",
    marginHorizontal: 10,
    marginBottom: 2,
  },
  russianText: {
    marginRight: 5,
    flex: 1,
    fontSize: 16,
  },
});
