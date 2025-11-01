import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export const SettingItem = ({ onClick, icon, title }) => {
  return (
    <TouchableOpacity onPress={onClick} style={styles.container}>
      {icon}
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: "white",
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
    paddingVertical: 10,
  },
  title: {
    marginTop: 10,
  },
});
