import { Tabs } from "expo-router";
import React from "react";

const layout = () => {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ headerShown: false, title: "Home" }}
      />
    </Tabs>
  );
};

export default layout;
