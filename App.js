import React from "react";
import { View } from "react-native";
import FormOne from "./components/screens/FormOne";

export default function App() {
  return (
    <View>
      <FormOne
        onSubmit={(data) => {
          console.log("FormOne Data:", data);
        }}
      />
    </View>
  );
}