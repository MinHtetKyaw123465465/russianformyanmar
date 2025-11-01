import React, { useContext, useState } from "react";
import { FlatList } from "react-native";
import { SafeArea } from "../components/safeare.component";
import { WotList } from "../components/wotList.component";
import { BlogContext } from "../context/blogContext/blogContext";
import NetInfo from "@react-native-community/netinfo";
import { useFocusEffect } from "@react-navigation/native";

export const WordOnTopicScreen = () => {
  const { labels } = useContext(BlogContext);

  const [isDataOn, setIsDataOn] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      NetInfo.fetch().then((state) => {
        if (!state.isConnected) {
          setIsDataOn(false);
        }
        if (!state.isConnected) {
          setIsDataOn(true);
        }
      });
      return () => {};
    }, [])
  );

  if (!isDataOn) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Opps! Please connect to internet and reload the app.</Text>
      </View>
    );
  }

  return (
    <SafeArea>
      <FlatList
        data={labels}
        keyExtractor={(item) => item}
        renderItem={({ item }) => {
          return <WotList label={item} />;
        }}
      />
    </SafeArea>
  );
};
