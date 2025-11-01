import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { StackNavigator } from "./src/navigation/stackNavigator";
import * as firebase from "firebase";
import { WordContextProvider } from "./src/context/wordcontext/wordContext";
import { FavouriteContextProvider } from "./src/context/favouritesContext/favouritesContext";
import { BlogContextProvider } from "./src/context/blogContext/blogContext";

const firebaseConfig = {
  apiKey: "AIzaSyCQ0leXAgZ_lJEcRy8MaIypbn-p58k93B0",
  authDomain: "russsiaapps.firebaseapp.com",
  databaseURL: "https://russsiaapps-default-rtdb.firebaseio.com",
  projectId: "russsiaapps",
  storageBucket: "russsiaapps.appspot.com",
  messagingSenderId: "793739013656",
  appId: "1:793739013656:web:6a499786c45144f531dd6d",
  measurementId: "G-9V0FKX9JVF",
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default function App() {
  return (
    <BlogContextProvider>
      <WordContextProvider>
        <FavouriteContextProvider>
          <NavigationContainer>
            <StackNavigator />
          </NavigationContainer>
        </FavouriteContextProvider>
      </WordContextProvider>
    </BlogContextProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
