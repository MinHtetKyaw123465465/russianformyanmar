import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from "react-native";

import posts from "../axios/posts";
import { PostCard } from "../components/postCard.component";
import { SafeArea } from "../components/safeare.component";

export const NewfeedScreen = () => {
  const [postList, setPostList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [pageToken, setPageToken] = useState("");
  const [nextLoading, setNextLoading] = useState(false);

  const getPosts = async () => {
    try {
      const response = await posts.get("/posts", {
        params: {
          key: "AIzaSyCQ0leXAgZ_lJEcRy8MaIypbn-p58k93B0",
          labels: "newFeed",
          maxResults: 5,
        },
      });
      setPageToken(response.data.nextPageToken);
      setPostList(response.data.items);
      setIsLoading(false);
    } catch (e) {
      console.log(e);
      setIsLoading(false);
      setError(e);
    }
  };

  const getNextPosts = async () => {
    if (pageToken) {
      try {
        const response = await posts.get("/posts", {
          params: {
            key: "AIzaSyCQ0leXAgZ_lJEcRy8MaIypbn-p58k93B0",
            labels: "newFeed",
            pageToken: pageToken,
          },
        });
        setPostList([...postList, ...response.data.items]);
        setNextLoading(false);
        setPageToken(response.data.nextPageToken);
      } catch (e) {
        console.log(e);
      }
    }
  };

  useEffect(() => {
    getPosts();
    setIsLoading(true);
  }, []);

  if (isLoading) {
    return (
      <SafeArea>
        <ActivityIndicator
          animating={true}
          size={25}
          color="gray"
          style={{ marginTop: 20 }}
        />
      </SafeArea>
    );
  }

  if (error) {
    return (
      <SafeArea>
        <Text style={{ alignSelf: "center", color: "red", marginTop: 20 }}>
          Opps! Something went wrong.
        </Text>
      </SafeArea>
    );
  }

  return (
    <SafeArea>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Blog Posts</Text>
      </View>
      <FlatList
        style={{ flexGrow: 0 }}
        showsVerticalScrollIndicator={false}
        data={postList}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          return (
            <PostCard
              post={item}
              postList={postList}
              nextLoading={nextLoading}
              pageToken={pageToken}
              setNextLoading={setNextLoading}
              getNextPosts={getNextPosts}
              index={index}
            />
          );
        }}
      />
    </SafeArea>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: "center",
    padding: 10,
  },
  headerText: {
    fontSize: 17,
  },
});
