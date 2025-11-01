import React, { useEffect } from "react";
import { ActivityIndicator, Platform } from "react-native";
import { WebView } from "react-native-webview";
import { AdbBanner } from "../axios/adb";
import { AdMobInterstitial } from "expo-ads-admob";

export const WotDetailScreen = ({ route }) => {
  const { content } = route.params;

  const interstitialAdID =
    Platform.OS === "ios"
      ? "ca-app-pub-3940256099942544/4411468910"
      : "ca-app-pub-2472405866346270/7454002271";

  const loadInter = async () => {
    try {
      await AdMobInterstitial.setAdUnitID(interstitialAdID);
      await AdMobInterstitial.requestAdAsync();
      await AdMobInterstitial.showAdAsync();
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    loadInter();
  }, []);

  return (
    <>
      <WebView
        showsVerticalScrollIndicator={false}
        startInLoadingState={true}
        originWhitelist={["*"]}
        source={{ html: content }}
        javaScriptEnabled={true}
        scalesPageToFit={false}
        renderLoading={() => {
          return (
            <ActivityIndicator
              animating={true}
              size={25}
              color="#00d1ff"
              style={{
                position: "absolute",
                top: 10,
                alignSelf: "center",
              }}
            />
          );
        }}
      />
      <AdbBanner />
    </>
  );
};
