import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export const PostCard = ({
  post,
  postList,
  nextLoading,
  pageToken,
  getNextPosts,
  setNextLoading,
  index,
}) => {
  const navigaton = useNavigation();

  return (
    <View>
      <View style={styles.container}>
        <View style={styles.textContainer}>
          <Text style={styles.cardText}>{post.title}</Text>
        </View>
        <View style={styles.continueButton}>
          <TouchableOpacity
            onPress={() =>
              navigaton.navigate("BlogDetail", { content: post.content })
            }
          >
            <Text style={styles.continueText}>Continue reading ....</Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* ပို့စ်ကဒ်တစ်ခုချင်းစီတိုင်းမှာ load more ဘားလေးပြမှာစိုးလို့ index post length ကိုတိုက်စစ်ထား */}
      {index + 1 === postList.length ? (
        <View>
          {nextLoading ? (
            <ActivityIndicator animating={true} size={25} color="gray" />
          ) : (
            pageToken && (
              <TouchableOpacity
                style={styles.loadMoreContainer}
                onPress={() => {
                  setNextLoading(true);
                  getNextPosts();
                }}
              >
                <Text>See more</Text>
              </TouchableOpacity>
            )
          )}
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 10,
    backgroundColor: "white",
    marginBottom: 5,
    elevation: 2,
    borderRadius: 10,
  },
  continueButton: {
    padding: 10,
    alignItems: "flex-end",
    backgroundColor: "white",
    elevation: 1,
    borderRadius: 10,
  },
  continueText: {
    color: "blue",
  },
  textContainer: {
    margin: 10,
    marginBottom: 20,
  },
  cardText: {
    fontSize: 15,
    color: "rgb(100,100,100)",
  },
  loadMoreContainer: {
    alignItems: "center",
    backgroundColor: "rgb(222,222,222)",
    padding: 10,
  },
});
