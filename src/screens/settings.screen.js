import React, { useState } from "react";
import { colors } from "../theme/colors";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Share,
  ScrollView,
  Modal,
  TouchableOpacity,
} from "react-native";
import { AppAds } from "../components/appAds.component";
import { SafeArea } from "../components/safeare.component";
import { SettingItem } from "../components/settingItem.component";

import AppLink from "react-native-app-link";
import Hyperlink from "react-native-hyperlink";

import { FontAwesome } from "@expo/vector-icons";
import { FontAwesome5 } from "@expo/vector-icons";

export const SettingsScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const appsData = [
    {
      url: "https://play.google.com/store/apps/details?id=com.qanda.learnroom",
      appName: "English for Myanmar",
      appStoreId: "",
      appStoreLocale: "",
      playStoreId: "com.qanda.learnroom",
      imageUrl:
        "https://images.pexels.com/photos/3084/person-woman-park-music.jpg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      caption: "Free courses, various useful lessons and games.",
    },
    {
      url:
        "https://play.google.com/store/apps/details?id=com.calamus.easykorean",
      appName: "Korean for Myanmar",
      appStoreId: "",
      appStoreLocale: "",
      playStoreId: "com.calamus.easykorean",
      imageUrl:
        "https://images.pexels.com/photos/6427160/pexels-photo-6427160.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      caption: "Free courses, various useful lessons and games.",
    },
    {
      url:
        "https://play.google.com/store/apps/details?id=com.calamus.easyenglishlite",
      appName: "English for Myanmar lite",
      appStoreId: "",
      appStoreLocale: "",
      playStoreId: "com.calamus.easyenglishlite",
      imageUrl:
        "https://images.pexels.com/photos/258117/pexels-photo-258117.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      caption: "Lite version of English for Myanmar",
    },
    {
      url: "https://play.google.com/store/apps/details?id=com.khtmhk.flodic",
      appName: "Floating Dictionary",
      appStoreId: "",
      appStoreLocale: "",
      playStoreId: "com.khtmhk.flodic",
      imageUrl:
        "https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      caption:
        "You can translate many languages without leaving current using app",
    },
  ];

  const onShare = async () => {
    try {
      const result = await Share.share({
        message:
          "https://play.google.com/store/apps/details?id=com.moekaung.lyrics&hl=en_US&gl=US",
        url:
          "https://play.google.com/store/apps/details?id=com.moekaung.lyrics",
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
        } else {
        }
      } else if (result.action === Share.dismissedAction) {
      }
    } catch (error) {
      alert(error.message);
    }
  };

  const openApp = (url, appName, appStoreId, appStoreLocale, playStoreId) => {
    AppLink.maybeOpenURL(url, {
      appName,
      appStoreId,
      appStoreLocale,
      playStoreId,
    })
      .then(() => {})
      .catch((err) => {});
  };

  return (
    <SafeArea>
      <Modal animationType="slide" transparent={true} visible={modalVisible}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalTitle}>
                About app Russian for Myanmar
              </Text>
              <View style={styles.modalHeader}>
                <Text>
                  Application for burmese people to learn Russian language.
                  Included features are -
                </Text>
                <Text>1. Russian - Myanmar dictionary.</Text>
                <Text>
                  Nearly 7000 words are included. But we are planning to add
                  more words on future. And the one great function is, you can
                  request the words, which are not found in dictionary. Teachers
                  and contributors will add words requested by you to dictionary
                  as soon as possible.
                </Text>
                <Text>2. Various topics -</Text>
                <Text>
                  Learn Russian language on various topics. There will be many
                  words, phrases related to given topic. Teachers and
                  contributors will be posting materials, contents and
                  interesting topics in this section. When they post new
                  material or something, you will receive notification.
                </Text>
                <Text>3. Newsfeed</Text>
                <Text>
                  Tired of learning boring lessons? You can still learn Russian
                  through our funny and valuabel posts. Many tips and keys to
                  learn Russian easily will be in this section.
                </Text>
                <Text style={styles.modalTitle}>Terms and conditions</Text>
                <Hyperlink linkDefault={true} linkStyle={{ color: "blue" }}>
                  <Text>
                    This app was intended to improve Russian learning platform
                    and environment for burmese people. However, you can't use
                    our app's all contents and material without permission. If
                    you somehow want to use these contents and materials, you
                    can reach us via Oo Phyo page
                    https://www.facebook.com/messages/106084154414527
                  </Text>
                </Hyperlink>
              </View>
            </ScrollView>
            <TouchableOpacity
              style={{ ...styles.openButton, backgroundColor: "#2196F3" }}
              onPress={() => {
                setModalVisible(!modalVisible);
              }}
            >
              <Text style={styles.textStyle}>Ok,I got it.</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>Settings</Text>
        </View>
        <SettingItem
          onClick={onShare}
          icon={<FontAwesome name="share-square" size={24} color="#0abf53" />}
          title="Share our app"
        />
        <SettingItem
          onClick={() =>
            openApp(
              "https://www.facebook.com/messages/106084154414527",
              "messenger",
              "",
              "",
              "com.facebook.katana"
            )
          }
          icon={
            <FontAwesome5 name="facebook-messenger" size={24} color="#0084ff" />
          }
          title="Ask to teachers"
        />
        <SettingItem
          onClick={() => setModalVisible(true)}
          title="About app!"
          icon={
            <FontAwesome
              name="exclamation-circle"
              size={24}
              color={colors.primary}
            />
          }
        />
        <View style={styles.headerContainer2}>
          <Text style={styles.headerText2}>Get other apps on PlayStore</Text>
        </View>
        <FlatList
          style={{ flexGrow: 0 }}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.url}
          data={appsData}
          renderItem={({ item }) => {
            return <AppAds item={item} />;
          }}
        />
      </ScrollView>
    </SafeArea>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    padding: 10,
  },
  headerText: {
    fontSize: 20,
  },
  headerText2: {
    fontSize: 16,
  },
  headerContainer2: {
    paddingHorizontal: 10,
    marginTop: 20,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
    marginBottom: 50,
  },
  modalView: {
    flex: 1,
    margin: 10,
    backgroundColor: "white",
    borderRadius: 5,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  openButton: {
    backgroundColor: "#F194FF",
    borderRadius: 20,
    padding: 10,
    elevation: 2,
    marginTop: 10,
    alignSelf: "flex-end",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalTitle: {
    marginBottom: 15,
    textAlign: "center",
    fontWeight: "bold",
  },
  modalHeader: {
    marginBottom: 5,
    fontWeight: "bold",
  },
});
