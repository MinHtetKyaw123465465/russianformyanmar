import React, { useContext, useState, useEffect } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
  Modal,
} from "react-native";
import { WordContext } from "../context/wordcontext/wordContext";
import { SafeArea } from "../components/safeare.component";
import { Searchbar } from "react-native-paper";
import { WordCard } from "../components/wordCard.component";
import { colors } from "../theme/colors";
import { AdbBanner } from "../axios/adb";
import NetInfo from "@react-native-community/netinfo";
import { Entypo } from "@expo/vector-icons";
import { TextInput } from "react-native-paper";

export const HomeScreen = () => {
  const [keyword, setKeyword] = useState("");
  const [isDataOn, setIsDataOn] = useState(true);
  const {
    results,
    searchRuWord,
    searchMmWord,
    clearResults,
    requestWord,
  } = useContext(WordContext);
  const [isRussian, setIsRussian] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [text, setText] = useState("");
  const [isRequested, setIsRequested] = useState(false);

  const imageURL = isRussian
    ? require("../../assets/russia.png")
    : require("../../assets/myanmar.png");

  useFocusEffect(
    React.useCallback(() => {
      NetInfo.fetch().then((state) => {
        if (!state.isConnected) {
          setIsDataOn(false);
        }
      });
      return () => {
        setKeyword("");
      };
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
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.subContainer}>
            <Text style={{ margin: 20, alignSelf: "center", fontSize: 20 }}>
              You can request word
            </Text>
            <TextInput
              label="Word"
              value={text}
              onChangeText={(text) => {
                setText(text);
                setIsRequested(false);
              }}
              style={{ margin: 10 }}
              autoCapitalize="none"
            />
            {isRequested && (
              <Text style={{ color: "green", alignSelf: "center" }}>
                Successfully requested!
              </Text>
            )}

            <View style={styles.iconBoxContainer}>
              <TouchableOpacity
                onPress={() => setModalVisible(!modalVisible)}
                style={styles.cancelBoxIcon}
              >
                <Text style={{ color: "white" }}>Close</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  requestWord(text);
                  setText("");
                  setIsRequested(true);
                }}
                style={styles.requestBoxIcon}
              >
                <Text style={{ color: "white" }}>Request</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <View style={styles.searchBarContainer}>
        <Searchbar
          value={keyword}
          placeholder="Введите слово"
          style={styles.searchBar}
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={(text) => {
            setKeyword(text);
            if (isRussian && text.length >= 1) {
              searchRuWord(text.trim().toLowerCase());
            }
            if (!isRussian && text.length >= 1) {
              searchMmWord(text.trim().toLowerCase());
            }
            if (text.length == 0) {
              clearResults();
            }
          }}
          onSubmitEditing={() => {
            if (isRussian && keyword.length) {
              searchRuWord(keyword.trim().toLowerCase());
            }
            if (!isRussian && keyword.length) {
              searchMmWord(keyword.trim().toLowerCase());
            }
          }}
        />
        <TouchableOpacity
          onPress={() => {
            setIsRussian(!isRussian);
            clearResults();
            setKeyword("");
            Alert.alert(
              "Changed language!",
              "You've changed language to search in it."
            );
          }}
        >
          <Image source={imageURL} style={styles.imageIcon} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          return <WordCard word={item} isRussian={isRussian} />;
        }}
      />
      <TouchableOpacity
        onPress={() => {
          setModalVisible(true);
          setIsRequested(false);
        }}
        style={styles.requestIcon}
      >
        <Entypo name="circle-with-plus" size={70} color={colors.primary} />
      </TouchableOpacity>
      <AdbBanner />
    </SafeArea>
  );
};

const styles = StyleSheet.create({
  searchBar: {
    flex: 1,
    marginVertical: 15,
    marginLeft: 15,
  },
  searchBarContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  imageIcon: {
    width: 40,
    height: 40,
    margin: 5,
    borderRadius: 20,
  },
  requestIcon: {
    position: "absolute",
    right: 10,
    bottom: 100,
  },
  requestBoxIcon: {
    padding: 15,
    margin: 10,
    backgroundColor: "green",
    borderRadius: 10,
    flex: 1,
  },
  cancelBoxIcon: {
    padding: 15,
    margin: 10,
    backgroundColor: "red",
    borderRadius: 10,
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  subContainer: {
    backgroundColor: "white",
    margin: 20,
    borderRadius: 10,
  },
  iconBoxContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
  },
});
