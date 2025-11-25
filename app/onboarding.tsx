import React from "react";
import { Text, View } from "react-native";
import { t } from "react-native-tailwindcss";

const Onboarding = () => {
  return (
    <View
      style={[
        t.mT10,
        t.mX4,
        t.roundedLg,
        t.textGreen500,
        t.border,
        t.borderB,
        t.pX20,

        t.bgBlue300,
        t.pY4,
      ]}
    >
      <Text style={[t.text4xl, t.underline]}>Onboarding</Text>
    </View>
  );
};

export default Onboarding;
