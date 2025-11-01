import React from "react";
import { AdMobBanner } from "expo-ads-admob";
import { Platform } from "react-native";

const adunitId =
  Platform.OS == "ios"
    ? "ca-app-pub-3940256099942544/2934735716"
    : "ca-app-pub-2472405866346270/4089472334";

export const AdbBanner = () => {
  return (
    <AdMobBanner
      style={{ alignSelf: "center" }}
      bannerSize="banner"
      adUnitID={adunitId}
      servePersonalizedAds={false}
      onDidFailToReceiveAdWithError={() => console.log("errror")}
    />
  );
};
