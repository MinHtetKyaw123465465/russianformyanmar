import React from "react";
import { StatusBar, SafeAreaView } from "react-native";

export const SafeArea = ({ children }) => {
  if (StatusBar.currentHeight) {
    return (
      <SafeAreaView style={{ flex: 1, marginTop: StatusBar.currentHeight }}>
        {children}
      </SafeAreaView>
    );
  }

  return <SafeAreaView style={{ flex: 1 }}>{children}</SafeAreaView>;
};
