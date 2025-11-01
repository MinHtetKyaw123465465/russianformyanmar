import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import * as Speech from "expo-speech";
import Toast from "react-native-simple-toast";
import { FavouriteContext } from "../context/favouritesContext/favouritesContext";
import { AdbBanner } from "../axios/adb";

export const WordDetailScreen = ({ route }) => {
  const { word } = route.params;
  const { favourites, addToFavourites, removeFromFavourites } = useContext(
    FavouriteContext
  );
  const isFavourite = favourites.find((w) => w.id === word.id);

  const speakWord = () => {
    const sayWord = word.russian;
    Speech.speak(sayWord, {
      language: "ru-RU",
    });
  };

  return (
    <>
      <View style={{ flex: 1, padding: 10 }}>
        <View style={styles.russianContainer}>
          <Text style={styles.russianText}>{word.russian}</Text>
          <TouchableOpacity onPress={speakWord}>
            <Ionicons name="volume-high-sharp" style={styles.icon} />
          </TouchableOpacity>
        </View>
        <View style={styles.myanmarContainer}>
          <Text style={styles.myanmarText}>{word.myanmar}</Text>
        </View>
        <TouchableOpacity
          style={styles.favouriteIcon}
          onPress={() => {
            !isFavourite ? addToFavourites(word) : removeFromFavourites(word);
            !isFavourite
              ? Toast.show("Saved to favourites!")
              : Toast.show("Removed from favourites!");
          }}
        >
          {!isFavourite ? (
            <Image
              style={styles.favouriteImage}
              source={require("../../assets/favorite.png")}
            />
          ) : (
            <Image
              style={styles.favouriteImage}
              source={require("../../assets/unfavorite.png")}
            />
          )}
        </TouchableOpacity>
      </View>
      <AdbBanner />
    </>
  );
};

const styles = StyleSheet.create({
  russianContainer: {
    flexDirection: "row",
    alignContent: "center",
  },
  russianText: {
    fontSize: 16,
  },
  icon: {
    marginLeft: 10,
    fontSize: 24,
    color: colors.primary,
  },
  myanmarText: {
    fontSize: 16,
    marginTop: 10,
  },
  favouriteImage: {
    width: 60,
    height: 60,
  },
  favouriteIcon: {
    position: "absolute",
    right: 20,
    bottom: 100,
  },
});
