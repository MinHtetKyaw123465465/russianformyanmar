import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { Entypo } from "@expo/vector-icons";
import { FontAwesome } from "@expo/vector-icons";
import { HomeScreen } from "../screens/home.screen";
import { colors } from "../theme/colors";
import { FavouritesScreen } from "../screens/favourites.screen";
import { NewfeedScreen } from "../screens/newfeed.screen";
import { WordOnTopicScreen } from "../screens/wordOnTopic.screen";
import { SettingsScreen } from "../screens/settings.screen";

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      tabBarOptions={{
        showLabel: false,
        activeTintColor: colors.primary,
        inactiveTintColor: "#dee1ec",
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="home" color={color} size={size} />;
          },
        }}
      />
      <Tab.Screen
        name="WordOnTopic"
        component={WordOnTopicScreen}
        options={{
          tabBarIcon: ({ color, size }) => {
            return <Entypo name="bell" color={color} size={size} />;
          },
        }}
      />
      <Tab.Screen
        name="NewFeed"
        component={NewfeedScreen}
        options={{
          tabBarIcon: ({ color, size }) => {
            return <FontAwesome name="feed" size={size} color={color} />;
          },
        }}
      />
      <Tab.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={{
          tabBarIcon: ({ color, size }) => {
            return (
              <FontAwesome name="star-half-full" size={size} color={color} />
            );
          },
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => {
            return (
              <Ionicons name="md-settings-outline" color={color} size={size} />
            );
          },
        }}
      />
    </Tab.Navigator>
  );
};
