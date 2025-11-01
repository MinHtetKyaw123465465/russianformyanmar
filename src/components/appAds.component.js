import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";

import AppLink from "react-native-app-link";

const width = Dimensions.get("window").width;

export const AppAds = ({ item }) => {
  const openApp = (url, appName, appStoreId, appStoreLocale, playStoreId) => {
    AppLink.maybeOpenURL(url, {
      appName,
      appStoreId,
      appStoreLocale,
      playStoreId,
    })
      .then(() => {
        // do stuff
      })
      .catch((err) => {
        // handle error
      });
  };

  return (
    <TouchableOpacity
      style={{ padding: 10 }}
      onPress={() =>
        openApp(
          item.url,
          item.appName,
          item.appStoreId,
          item.appStoreLocale,
          item.playStoreId
        )
      }
    >
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View>
        <Text style={styles.title}>{item.appName}</Text>
        <Text style={styles.caption}>{item.caption}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  image: {
    width: width / 1.5 - 20,
    height: width / 2.25 - 20,
    borderRadius: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 5,
  },
  caption: {
    fontSize: 13,
    width: width / 1.5 - 20,
  },
});
