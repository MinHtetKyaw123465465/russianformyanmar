import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import blog from "../axios/posts";
import { useNavigation } from "@react-navigation/native";
import { FadeInView } from "./fadeView.component";

export const WotList = ({ label }) => {
  const [posts, setPosts] = useState([]);

  const navigation = useNavigation();

  const getPosts = async () => {
    try {
      const response = await blog.get("/posts", {
        params: {
          labels: label,
          key: "AIzaSyCQ0leXAgZ_lJEcRy8MaIypbn-p58k93B0",
          maxResults: 20,
          fetchImages: true,
        },
      });

      setPosts(response.data.items);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  if (!posts.length) {
    return null;
  }

  return (
    <FadeInView>
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>{label}</Text>
        </View>
        <FlatList
          horizontal
          data={posts}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            return (
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("WotDetail", {
                    content: item.content,
                  })
                }
              >
                <View style={styles.cardContainer}>
                  <Image
                    source={{ uri: item.images[0].url }}
                    style={styles.cardImage}
                  />
                </View>
                <View>
                  <Text style={styles.cardText}>{item.title}</Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </FadeInView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 2,
  },
  headerContainer: {
    padding: 2,
    marginLeft: 10,
  },
  headerText: {
    fontSize: 17,
    marginBottom: 5,
    fontWeight: "bold",
  },
  cardContainer: {
    marginHorizontal: 5,
    backgroundColor: "white",
    borderRadius: 5,
  },
  cardImage: {
    resizeMode: "cover",
    width: 100,
    height: 100,
    borderRadius: 5,
  },
  cardText: {
    marginHorizontal: 5,
    alignSelf: "flex-start",
    width: 100,
    color: "black",
    fontSize: 12,
  },
});
