import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { TabNavigator } from "./tabNavigator";
import { WordDetailScreen } from "../screens/wordDetail.screen";
import { BlogPostDetailScreen } from "../screens/blogPostDetail.screen";
import { WotDetailScreen } from "../screens/wotDetail.screen";

const Stack = createStackNavigator();

export const StackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Screen1"
        component={TabNavigator}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="WordDetail"
        component={WordDetailScreen}
        options={{
          headerTitle: "Details",
        }}
      />
      <Stack.Screen
        name="BlogDetail"
        component={BlogPostDetailScreen}
        options={{
          headerTitle: "Blog Post",
        }}
      />
      <Stack.Screen
        name="WotDetail"
        component={WotDetailScreen}
        options={{
          headerTitle: "Details",
        }}
      />
    </Stack.Navigator>
  );
};
