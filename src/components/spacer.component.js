import React from "react";
import { View, StyleSheet } from "react-native";

export const Spacer = ({ children, size = 5 }) => {
  return <View style={{ margin: size }}>{children}</View>;
};
