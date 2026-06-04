import React from "react";
import { View } from "react-native";
import { WebView } from "react-native-webview";

export default function Experiencia() {
  return (
    <View style={{ flex: 1 }}>
      <WebView
        source={{
          uri: "https://www.youtube.com/watch?v=LKKrnjfH3nQ&list=RDMMLKKrnjfH3nQ&start_radio=1",
        }}
      />
    </View>
  );
}
