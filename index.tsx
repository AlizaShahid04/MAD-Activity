import React from "react";
import { ScrollView } from "react-native";

import FormOne from "../../components/screens/FormOne";
import FormTwo from "../../components/screens/FormTwo";
import FormModel from "../../components/screens/FormModel";

export default function HomeScreen() {
  return (
    <ScrollView style={{ marginTop: 50 }}>
      <FormOne title="Form using Props" />
      <FormTwo title="Form using Destructuring" />
      <FormModel />
    </ScrollView>
  );
}