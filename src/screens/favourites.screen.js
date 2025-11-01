import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { SafeArea } from "../components/safeare.component";
import { FavouriteContext } from "../context/favouritesContext/favouritesContext";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import Toast from "react-native-simple-toast";
import { AdbBanner } from "../axios/adb";

export const FavouritesScreen = ({ navigation }) => {
  const { favourites, removeFromFavourites } = useContext(FavouriteContext);

  return (
    <SafeArea>
      <View style={styles.headerContainer}>
        <Image
          source={require("../../assets/unfavorite.png")}
          style={styles.headerIcon}
        />
        <Text style={styles.headerText}>Favourites</Text>
      </View>
      <AdbBanner />
      {!favourites.length ? (
        <View>
          <Text style={{ margin: 10 }}>
            You can add words to your favourites list
          </Text>
        </View>
      ) : (
        <FlatList
          data={favourites}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            return (
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("WordDetail", {
                    word: item,
                  })
                }
              >
                <View style={styles.favouriteContainer}>
                  <Text style={styles.favouriteText}>{item.russian}</Text>
                  <TouchableOpacity
                    onPress={() => {
                      removeFromFavourites(item);
                      Toast.show("Removed from favourites!");
                    }}
                  >
                    <Ionicons name="remove-circle" style={styles.removeIcon} />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </SafeArea>
  );
};

const styles = StyleSheet.create({
  favouriteContainer: {
    backgroundColor: "white",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    marginBottom: 3,
  },
  favouriteText: {
    fontSize: 17,
  },
  removeIcon: {
    fontSize: 25,
    color: colors.primary,
  },
  headerContainer: {
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  headerIcon: { width: 25, height: 25, marginRight: 10 },
  headerText: { fontSize: 17 },
});
